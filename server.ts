import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Audio TTS requires v1beta (SDK 3.0+ defaults to v1).
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ALLOWED_VOICES = new Set(['Charon', 'Puck', 'Kore', 'Fenrir', 'Zephyr']);
const MAX_TEXT_LENGTH = 2500;
const MAX_CACHE_ENTRIES = 24;

const ttsCache = new Map<string, Buffer>();

function getCachedWav(key: string): Buffer | undefined {
  const hit = ttsCache.get(key);
  if (hit) {
    // Refresh recency
    ttsCache.delete(key);
    ttsCache.set(key, hit);
  }
  return hit;
}

function setCachedWav(key: string, buffer: Buffer) {
  if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) {
      ttsCache.delete(oldestKey);
    }
  }
  ttsCache.set(key, buffer);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/tts', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error:
            'Voice narration service is not configured right now. You can read the transcript or record/upload your own voice.',
        });
      }

      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const rawVoice = typeof req.body?.voice === 'string' ? req.body.voice.trim() : 'Charon';
      const rawStyle =
        typeof req.body?.style === 'string' && req.body.style.trim().length > 0
          ? req.body.style.trim().slice(0, 220)
          : 'Warm, grounded, heartfelt human storyteller speaking unhurriedly to a close friend';

      if (!rawText) {
        return res.status(400).json({ error: 'Narration text is required.' });
      }
      if (rawText.length > MAX_TEXT_LENGTH) {
        return res.status(400).json({ error: 'Narration text is too long.' });
      }

      const safeVoice = ALLOWED_VOICES.has(rawVoice) ? rawVoice : 'Charon';
      const cacheKey = `${safeVoice}::${rawStyle}::${rawText}`;
      const cached = getCachedWav(cacheKey);

      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.status(200).send(cached);
      }

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-tts',
        input: [
          {
            type: 'text',
            text: rawText,
            annotations: [
              {
                type: 'speech_metadata',
                style: rawStyle,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: 'en-US',
              voice: safeVoice,
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        return res.status(502).json({
          error: 'Could not generate narration audio. Please try again or upload your own voice.',
        });
      }

      const wavBuffer = Buffer.from(audio.data, 'base64');
      setCachedWav(cacheKey, wavBuffer);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.status(200).send(wavBuffer);
    } catch (err) {
      const status =
        typeof (err as { status?: number })?.status === 'number' &&
        (err as { status: number }).status >= 400 &&
        (err as { status: number }).status < 600
          ? (err as { status: number }).status
          : 502;
      console.error('[/api/tts] failed:', err instanceof Error ? err.message : err);
      return res.status(status).json({
        error:
          'Unable to generate voice narration right now. Please retry in a moment, or use your own recorded voice.',
      });
    }
  });

  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
