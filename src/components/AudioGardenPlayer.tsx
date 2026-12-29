import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FileText,
  Loader2,
  Mic,
  Music,
  Pause,
  Play,
  RotateCcw,
  Square,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { VOICEOVER_TRANSCRIPT } from '../data/defaultContent';

interface VoiceOption {
  id: 'Charon' | 'Zephyr' | 'Kore' | 'Puck';
  label: string;
  description: string;
  style: string;
}

const VOICE_OPTIONS: VoiceOption[] = [
  {
    id: 'Charon',
    label: 'Warm Storyteller',
    description: 'Deep, calm, heartfelt voice',
    style:
      'Warm, grounded, heartfelt human storyteller speaking unhurriedly to a close friend, with gentle sincerity and natural warmth',
  },
  {
    id: 'Zephyr',
    label: 'Calm Narrator',
    description: 'Peaceful, reflective tone',
    style:
      'Calm, reflective, intimate narrator speaking softly with genuine emotion and unhurried natural pauses',
  },
  {
    id: 'Kore',
    label: 'Gentle Host',
    description: 'Warm, welcoming female voice',
    style:
      'Warm, sincere, inviting host speaking naturally and softly as if welcoming someone home for the first time',
  },
  {
    id: 'Puck',
    label: 'Friendly Guide',
    description: 'Expressive, bright, personal',
    style:
      'Friendly, authentic, expressive human speaker sharing a meaningful story with genuine warmth and conversational rhythm',
  },
];

// Gentle breathing pauses for expressive TTS delivery (displayed transcript stays clean)
const NATURAL_TTS_SCRIPT =
  'Somewhere in the middle of everything life asks of us, you might still look around at a crowded room or a busy feed and wonder where you can honestly talk about God. <breath> Welcome to Trinity and I — the garden of His presence. <breath> Our name itself speaks of intimacy with the Godhead: Trinity, God — Father, Son, and Holy Spirit — and I, walking together in personal communion. And the Garden of His Presence calls us back to the intimacy of the Garden of Eden, where humanity walked closely with God in the cool of the day without distance or hiding. <breath> Founded on the 29th of January 2026, we exist to seek and to save the lost through the Gospel of Jesus Christ, and to walk together so nobody grows alone. <breath> Whether it is your first Wednesday night at 10 p.m., your quietest Saturday prayer, or your next chapter in Scripture, there is a place in this garden for you.';

const IDB_NAME = 'trinity-and-i-voice';
const IDB_STORE = 'recordings';
const IDB_KEY = 'welcome-story-custom-voice';

interface SavedVoiceRecord {
  blob: Blob;
  label: string;
  savedAt: number;
}

function openVoiceDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadSavedVoice(): Promise<SavedVoiceRecord | null> {
  try {
    const db = await openVoiceDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const getReq = store.get(IDB_KEY);
      getReq.onsuccess = () => {
        resolve((getReq.result as SavedVoiceRecord) || null);
      };
      getReq.onerror = () => reject(getReq.error);
    });
  } catch {
    return null;
  }
}

async function saveCustomVoice(record: SavedVoiceRecord): Promise<void> {
  const db = await openVoiceDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(record, IDB_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteCustomVoice(): Promise<void> {
  const db = await openVoiceDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(IDB_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function AudioGardenPlayer() {
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [chimesEnabled, setChimesEnabled] = useState(false);

  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [voicePanelOpen, setVoicePanelOpen] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<VoiceOption['id']>('Charon');

  const [useCustomVoice, setUseCustomVoice] = useState(false);
  const [customVoiceLabel, setCustomVoiceLabel] = useState<string | null>(null);
  const [customVoiceUrl, setCustomVoiceUrl] = useState<string | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const ttsBlobUrlsRef = useRef<Map<string, string>>(new Map());
  const customUrlRef = useRef<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopChimes = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      try {
        masterGainRef.current.gain.setTargetAtTime(
          0,
          audioCtxRef.current.currentTime,
          0.12
        );
      } catch {
        // ignore
      }
    }
  }, []);

  const startChimes = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      if (!masterGainRef.current) {
        const master = ctx.createGain();
        master.connect(ctx.destination);
        masterGainRef.current = master;
      }
      masterGainRef.current.gain.setTargetAtTime(
        muted ? 0 : volume * 0.08,
        ctx.currentTime,
        0.1
      );

      // Gentle major pentatonic garden chimes kept softly beneath speech
      const notes = [261.63, 329.63, 392.0, 440.0, 587.33];
      let step = 0;

      const playGentleNote = () => {
        if (!audioCtxRef.current || !masterGainRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createOscillator();
        const noteGain = audioCtxRef.current.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);
        step += 1;

        noteGain.gain.setValueAtTime(0, now);
        noteGain.gain.linearRampToValueAtTime(0.35, now + 0.55);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + 3.4);

        osc.connect(noteGain);
        noteGain.connect(masterGainRef.current);
        osc.start(now);
        osc.stop(now + 3.5);
      };

      stopChimes();
      playGentleNote();
      intervalRef.current = window.setInterval(playGentleNote, 2400);
    } catch {
      // Ambience is optional; ignore browser restrictions
    }
  }, [muted, stopChimes, volume]);

  const stopPlayback = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    stopChimes();
    setPlaying(false);
  }, [stopChimes]);

  const cleanupRecordingStream = useCallback(() => {
    if (recordTimerRef.current) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    mediaRecorderRef.current = null;
  }, []);

  // Load any previously saved custom voice recording from IndexedDB
  useEffect(() => {
    let active = true;
    loadSavedVoice().then((saved) => {
      if (!active || !saved) return;
      const url = URL.createObjectURL(saved.blob);
      customUrlRef.current = url;
      setCustomVoiceUrl(url);
      setCustomVoiceLabel(saved.label);
      setUseCustomVoice(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Sync mute & volume on both audio element and optional chimes
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.muted = muted;
      audioElRef.current.volume = volume;
    }
    if (masterGainRef.current && audioCtxRef.current && playing && chimesEnabled) {
      masterGainRef.current.gain.setTargetAtTime(
        muted ? 0 : volume * 0.08,
        audioCtxRef.current.currentTime,
        0.08
      );
    }
  }, [muted, volume, playing, chimesEnabled]);

  useEffect(() => {
    if (!playing) return;
    if (chimesEnabled) {
      startChimes();
    } else {
      stopChimes();
    }
  }, [chimesEnabled, playing, startChimes, stopChimes]);

  // Cleanup all audio resources & blob URLs on unmount
  useEffect(() => {
    return () => {
      stopPlayback();
      cleanupRecordingStream();
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.src = '';
        audioElRef.current = null;
      }
      ttsBlobUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      ttsBlobUrlsRef.current.clear();
      if (customUrlRef.current) {
        URL.revokeObjectURL(customUrlRef.current);
        customUrlRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [cleanupRecordingStream, stopPlayback]);

  const attachAndPlayUrl = async (url: string) => {
    if (!audioElRef.current) {
      const el = new Audio();
      el.preload = 'auto';
      el.addEventListener('ended', () => {
        setPlaying(false);
        stopChimes();
      });
      el.addEventListener('error', () => {
        setPlaying(false);
        setLoading(false);
        stopChimes();
        setErrorMsg('Audio playback failed. Please try again or upload a different file.');
      });
      audioElRef.current = el;
    }

    const audio = audioElRef.current;
    if (audio.src !== url) {
      audio.src = url;
      audio.currentTime = 0;
    }
    audio.muted = muted;
    audio.volume = volume;
    await audio.play();
    setPlaying(true);
    if (chimesEnabled) {
      startChimes();
    }
  };

  const fetchNarrationUrl = async (voiceId: VoiceOption['id']): Promise<string> => {
    const cached = ttsBlobUrlsRef.current.get(voiceId);
    if (cached) return cached;

    const voiceMeta =
      VOICE_OPTIONS.find((v) => v.id === voiceId) || VOICE_OPTIONS[0];

    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: NATURAL_TTS_SCRIPT,
        voice: voiceMeta.id,
        style: voiceMeta.style,
      }),
    });

    if (!response.ok) {
      let message =
        'Voice narration could not be generated right now. You can retry or record/upload your own voice.';
      try {
        const data = (await response.json()) as { error?: string };
        if (data?.error) message = data.error;
      } catch {
        // use default message
      }
      throw new Error(message);
    }

    const wavBlob = await response.blob();
    const url = URL.createObjectURL(wavBlob);
    ttsBlobUrlsRef.current.set(voiceId, url);
    return url;
  };

  const startPlayback = async (overrideVoice?: VoiceOption['id'], forceCustom?: boolean) => {
    setErrorMsg(null);
    const shouldUseCustom =
      typeof forceCustom === 'boolean' ? forceCustom : useCustomVoice && Boolean(customVoiceUrl);

    if (shouldUseCustom && customVoiceUrl) {
      try {
        await attachAndPlayUrl(customVoiceUrl);
      } catch {
        setErrorMsg('Could not play your saved voice recording. Please re-record or upload another clip.');
      }
      return;
    }

    const targetVoice = overrideVoice || selectedVoice;
    setLoading(true);
    try {
      const url = await fetchNarrationUrl(targetVoice);
      await attachAndPlayUrl(url);
    } catch (err) {
      setPlaying(false);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to play welcome story right now. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    if (loading) return;
    if (playing) {
      stopPlayback();
    } else {
      void startPlayback();
    }
  };

  const handleReplay = () => {
    if (audioElRef.current) {
      audioElRef.current.currentTime = 0;
    }
    if (!playing) {
      void startPlayback();
    }
  };

  const handleSelectVoice = (voiceId: VoiceOption['id']) => {
    const wasPlaying = playing;
    stopPlayback();
    setSelectedVoice(voiceId);
    setUseCustomVoice(false);
    setErrorMsg(null);
    if (wasPlaying) {
      void startPlayback(voiceId, false);
    }
  };

  const handleStartRecording = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setErrorMsg('Microphone recording is not supported in this browser. Please upload a voice note instead.');
      return;
    }

    stopPlayback();
    setTranscriptOpen(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const mimeCandidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const chosenMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
      const recorder = chosenMime
        ? new MediaRecorder(stream, { mimeType: chosenMime })
        : new MediaRecorder(stream);

      recordedChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          recordedChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        const mimeType = recorder.mimeType || 'audio/webm';
        const blob = new Blob(recordedChunksRef.current, { type: mimeType });
        cleanupRecordingStream();
        setIsRecording(false);

        if (blob.size < 500) {
          setErrorMsg('Recording was too short. Please try again and speak for a few seconds.');
          return;
        }

        const label = 'My Recorded Voice';
        try {
          await saveCustomVoice({ blob, label, savedAt: Date.now() });
        } catch {
          // Keep usable for this session even if IndexedDB is blocked
        }

        if (customUrlRef.current) {
          URL.revokeObjectURL(customUrlRef.current);
        }
        const url = URL.createObjectURL(blob);
        customUrlRef.current = url;
        setCustomVoiceUrl(url);
        setCustomVoiceLabel(label);
        setUseCustomVoice(true);
        setErrorMsg(null);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      recordTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1000);
    } catch {
      cleanupRecordingStream();
      setIsRecording(false);
      setErrorMsg('Microphone permission was denied. You can allow it in your browser or upload an audio file instead.');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('audio/')) {
      setErrorMsg('Please choose an audio file (MP3, WAV, M4A, OGG, or WebM).');
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setErrorMsg('Please choose an audio file smaller than 25 MB.');
      return;
    }

    stopPlayback();
    setErrorMsg(null);

    const label = file.name.length > 28 ? `${file.name.slice(0, 25)}...` : file.name;
    try {
      await saveCustomVoice({ blob: file, label, savedAt: Date.now() });
    } catch {
      // Still usable for current session
    }

    if (customUrlRef.current) {
      URL.revokeObjectURL(customUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    customUrlRef.current = url;
    setCustomVoiceUrl(url);
    setCustomVoiceLabel(label);
    setUseCustomVoice(true);
  };

  const handleDeleteCustomVoice = async () => {
    stopPlayback();
    try {
      await deleteCustomVoice();
    } catch {
      // ignore
    }
    if (customUrlRef.current) {
      URL.revokeObjectURL(customUrlRef.current);
      customUrlRef.current = null;
    }
    setCustomVoiceUrl(null);
    setCustomVoiceLabel(null);
    setUseCustomVoice(false);
  };

  const activeVoiceLabel = useCustomVoice && customVoiceLabel
    ? customVoiceLabel
    : VOICE_OPTIONS.find((v) => v.id === selectedVoice)?.label || 'Warm Storyteller';

  return (
    <div className="relative">
      <div className="inline-flex flex-wrap items-center gap-2 px-3 py-2 rounded-xl border border-[#529B6B]/45 bg-[#122D21]/92 shadow-sm">
        <button
          type="button"
          onClick={togglePlay}
          disabled={loading || isRecording}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#266044] hover:bg-[#327855] disabled:opacity-70 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={playing}
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              <span>Preparing Voice…</span>
            </>
          ) : playing ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pause Story</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Listen to Welcome Story</span>
            </>
          )}
        </button>

        {playing && (
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Restart welcome story"
            title="Restart"
            className="p-1.5 rounded-lg text-[#F9C68D] hover:text-white hover:bg-[#1E4A35] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="p-1.5 rounded-lg text-[#F9C68D] hover:text-white hover:bg-[#1E4A35] transition-colors cursor-pointer"
        >
          {muted ? (
            <VolumeX className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <input
          type="range"
          min={0.1}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          aria-label="Audio volume"
          className="w-16 accent-[#529B6B] cursor-pointer hidden sm:block"
        />

        <button
          type="button"
          onClick={() => setVoicePanelOpen((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
            voicePanelOpen || useCustomVoice
              ? 'bg-[#266044]/75 text-white border border-[#93D3A3]/45'
              : 'text-[#FFF6EC] hover:text-white hover:bg-[#1E4A35]'
          }`}
        >
          <Mic className="w-3.5 h-3.5 text-[#F9C68D]" aria-hidden="true" />
          <span>{useCustomVoice ? 'My Voice' : 'Use My Voice'}</span>
        </button>

        <button
          type="button"
          onClick={() => setTranscriptOpen((prev) => !prev)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#FFF6EC] hover:text-white hover:bg-[#1E4A35] transition-colors cursor-pointer whitespace-nowrap"
        >
          <FileText className="w-3.5 h-3.5 text-[#93D3A3]" aria-hidden="true" />
          <span>Transcript</span>
        </button>
      </div>

      <p className="mt-1.5 text-[11px] text-[#F9E3C6]/80">
        Active voice: <span className="font-semibold text-[#FFF6EC]">{activeVoiceLabel}</span>
      </p>

      {errorMsg && (
        <div
          role="alert"
          className="mt-2.5 max-w-xl px-4 py-3 rounded-xl bg-[#4A1605] border border-[#F5A33B]/60 text-xs text-[#FFF6EC] flex items-start justify-between gap-3"
        >
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            aria-label="Dismiss error"
            className="text-[#F9C68D] hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {voicePanelOpen && (
        <div
          role="region"
          aria-label="Voice selection and custom voice recording"
          className="mt-3 max-w-xl p-5 rounded-2xl bg-[#163829] border border-[#529B6B]/45 shadow-xl text-left space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="eyebrow-label text-[#93D3A3] block">
                Narration Voice
              </span>
              <p className="text-xs text-[#F9E3C6]/90 mt-0.5">
                Pick a natural storyteller voice, or record/upload your own voice to tell the story.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setVoicePanelOpen(false)}
              aria-label="Close voice settings"
              className="p-1 rounded-md text-[#F9C68D] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {VOICE_OPTIONS.map((opt) => {
              const active = !useCustomVoice && selectedVoice === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectVoice(opt.id)}
                  className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#266044] border-[#93D3A3] text-white'
                      : 'bg-[#122D21] border-[#529B6B]/35 text-[#FFF6EC] hover:border-[#93D3A3]/70'
                  }`}
                >
                  <div className="text-xs font-bold">{opt.label}</div>
                  <div className="text-[11px] text-[#E6F2EA]/80 mt-0.5">{opt.description}</div>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#529B6B]/35 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#F9C68D]">
                Use Your Own Voice (Saved in This Browser)
              </span>
              <button
                type="button"
                onClick={() => setChimesEnabled((c) => !c)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${
                  chimesEnabled
                    ? 'bg-[#266044] border-[#93D3A3]/70 text-white'
                    : 'bg-[#122D21] border-[#529B6B]/35 text-[#E6F2EA]'
                }`}
              >
                <Music className="w-3 h-3" aria-hidden="true" />
                <span>Soft Chimes: {chimesEnabled ? 'On' : 'Off'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isRecording ? (
                <button
                  type="button"
                  onClick={handleStopRecording}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#B83A1E] hover:bg-[#D14828] text-xs font-bold text-white cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Stop &amp; Save ({formatTimer(recordingSeconds)})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleStartRecording()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F07824] hover:bg-[#D96414] text-xs font-bold text-white cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Record My Voice</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isRecording}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#93D3A3]/55 bg-[#122D21] hover:bg-[#1E4A35] disabled:opacity-60 text-xs font-semibold text-[#FFF6EC] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#93D3A3]" aria-hidden="true" />
                <span>Upload Audio Clip</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={(e) => void handleUploadFile(e)}
                className="hidden"
              />
            </div>

            {customVoiceUrl && customVoiceLabel && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#122D21] border border-[#93D3A3]/40">
                <div className="text-xs text-[#FFF6EC]">
                  Saved: <span className="font-semibold text-[#93D3A3]">{customVoiceLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback();
                      setUseCustomVoice(true);
                      void startPlayback(undefined, true);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#266044] hover:bg-[#327855] text-[11px] font-semibold text-white cursor-pointer"
                  >
                    Play Mine
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteCustomVoice()}
                    aria-label="Remove my saved voice"
                    className="p-1.5 rounded-lg text-[#F9C68D] hover:text-white hover:bg-[#4A1605] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {transcriptOpen && (
        <div
          role="dialog"
          aria-label="Welcome voiceover transcript"
          className="mt-3 max-w-xl p-5 rounded-2xl bg-[#163829] border border-[#529B6B]/45 shadow-xl text-left"
        >
          <div className="flex items-center justify-between gap-4 mb-2">
            <span className="eyebrow-label text-[#93D3A3]">
              {isRecording ? 'Read Along While Recording' : 'Welcome Audio Transcript'}
            </span>
            <button
              type="button"
              onClick={() => setTranscriptOpen(false)}
              aria-label="Close transcript"
              className="p-1 rounded-md text-[#F9C68D] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="font-scripture text-lg leading-relaxed text-[#FFF6EC]">
            &ldquo;{VOICEOVER_TRANSCRIPT}&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
