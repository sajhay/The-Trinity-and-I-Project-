import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

export function ScrollGrowthLine() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }
    const onScroll = () => {
      const scrollMax = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollMax)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalLength = 600;
  const dashOffset = totalLength * (1 - progress);

  return (
    <div
      className="pointer-events-none fixed left-3 lg:left-5 top-28 bottom-16 z-20 hidden xl:flex flex-col items-center w-4"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 20 600"
        preserveAspectRatio="none"
        className="w-4 h-full overflow-visible"
      >
        <path
          d="M10 0 Q18 100 10 200 T10 400 T10 600"
          fill="none"
          stroke="rgba(147, 211, 163, 0.25)"
          strokeWidth="1.5"
        />
        <path
          d="M10 0 Q18 100 10 200 T10 400 T10 600"
          fill="none"
          stroke="#529B6B"
          strokeWidth="2.2"
          strokeDasharray={totalLength}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
        <circle
          cx="10"
          cy={progress * 600}
          r="4.5"
          fill="#F5A33B"
          className="animate-firefly"
        />
      </svg>
    </div>
  );
}

export function GardenButterflyPointer() {
  const wingRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [nearInteractive, setNearInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let currX = -100;
    let currY = -100;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX + 14;
      targetY = e.clientY - 14;
      const target = e.target as HTMLElement | null;
      const hoveredCta = target?.closest('a, button, [data-cursor]');
      setNearInteractive(Boolean(hoveredCta));
    };

    const tick = () => {
      currX += (targetX - currX) * 0.16;
      currY += (targetY - currY) * 0.16;
      if (wingRef.current) {
        wingRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80]" aria-hidden="true">
      <div
        ref={wingRef}
        className={`fixed top-0 left-0 transition-opacity duration-200 ${
          nearInteractive ? 'opacity-95 scale-110' : 'opacity-65 scale-90'
        }`}
      >
        <svg viewBox="0 0 28 24" className="w-5 h-5 animate-wing" fill="none">
          <path
            d="M14 13 C8 4, 2 5, 3 11 C4 16, 10 15, 14 14 Z"
            fill="#F5A33B"
            fillOpacity="0.92"
          />
          <path
            d="M14 13 C20 4, 26 5, 25 11 C24 16, 18 15, 14 14 Z"
            fill="#93D3A3"
            fillOpacity="0.9"
          />
          <line x1="14" y1="8" x2="14" y2="18" stroke="#FFF6EC" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

export function FloatingGardenParticles({
  count = 10,
  className = '',
}: {
  count?: number;
  className?: string;
}) {
  const dots = Array.from({ length: count }, (_, i) => {
    const left = `${(i * 19 + 7) % 94}%`;
    const top = `${(i * 29 + 11) % 88}%`;
    const size = i % 3 === 0 ? 7 : i % 2 === 0 ? 5 : 4;
    const isGreen = i % 2 === 1;
    const duration = 6.5 + (i % 4) * 1.4;
    const delay = (i % 5) * 0.65;
    return { i, left, top, size, isGreen, duration, delay };
  });

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {dots.map((dot) => (
        <motion.span
          key={dot.i}
          className="absolute rounded-full"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            backgroundColor: dot.isGreen ? '#93D3A3' : '#F5A33B',
            boxShadow: dot.isGreen
              ? '0 0 12px rgba(147, 211, 163, 0.7)'
              : '0 0 12px rgba(245, 163, 59, 0.75)',
          }}
          animate={{
            y: [0, -22, 6, 0],
            x: [0, 10, -8, 0],
            opacity: [0.22, 0.82, 0.35, 0.22],
            scale: [0.85, 1.2, 0.95, 0.85],
          }}
          transition={{
            duration: dot.duration,
            delay: dot.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export function RevealBlock({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.62,
        delay: delayMs / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedGardenCard({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -5, transition: { duration: 0.22, ease: 'easeOut' } }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay: delayMs / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedLightbox({
  open,
  onClose,
  label,
  maxWidthClass = 'max-w-2xl',
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`relative ${maxWidthClass} w-full bg-[#4A1605] border border-[#529B6B]/45 rounded-2xl overflow-hidden shadow-2xl text-[#FFF6EC]`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#173B2C] text-white hover:bg-[#245C42] cursor-pointer transition-transform hover:scale-105"
            >
              <X className="w-5 h-5" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AnimatedCounter({
  value,
  suffix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(value);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started, value]);

  useEffect(() => {
    if (!started) return;
    const duration = 1100;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [started, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export function HeroScrollCue({ href = '#place-to-belong' }: { href?: string }) {
  return (
    <a
      href={href}
      aria-label="Scroll down into Trinity and I"
      className="inline-flex flex-col items-center gap-1.5 text-[#93D3A3] hover:text-[#F9C68D] transition-colors animate-seed-bob"
    >
      <span className="w-4 h-6 rounded-full border-2 border-[#529B6B]/85 flex items-start justify-center p-1 bg-[#173B2C]/80">
        <span className="w-1.5 h-2 rounded-full bg-[#93D3A3]" />
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFF6EC]">
        Explore
      </span>
    </a>
  );
}

export function BotanicalLeafDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-2 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-[#529B6B]/40" />
      <svg viewBox="0 0 112 36" className="w-28 h-9 shrink-0 overflow-visible" fill="none">
        <g className="animate-leaf-sway">
          <path
            d="M56 30 C44 16, 30 10, 14 14 C24 24, 40 27, 56 30 Z"
            fill="#2B6E4B"
          />
          <path
            d="M56 30 C48 20, 38 14, 26 9 C33 21, 44 25, 56 30 Z"
            fill="#529B6B"
          />
        </g>
        <g className="animate-leaf-sway-alt">
          <path
            d="M56 30 C68 16, 82 10, 98 14 C88 24, 72 27, 56 30 Z"
            fill="#2B6E4B"
          />
          <path
            d="M56 30 C64 20, 74 14, 86 9 C79 21, 68 25, 56 30 Z"
            fill="#93D3A3"
          />
        </g>
        <circle cx="56" cy="12" r="4.5" fill="#F5A33B" className="animate-firefly" />
      </svg>
      <span className="h-px flex-1 bg-[#529B6B]/40" />
    </div>
  );
}

export function DistantDeerMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 210 150"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Swaying green fern & palm tuft around deer */}
      <path
        d="M14 136 C28 102, 48 84, 72 78 C54 102, 44 120, 46 136 Z"
        fill="#2B6E4B"
        fillOpacity="0.65"
        className="animate-leaf-sway"
      />
      <path
        d="M142 136 C158 106, 178 92, 198 88 C182 110, 172 124, 172 136 Z"
        fill="#529B6B"
        fillOpacity="0.55"
        className="animate-leaf-sway-alt"
      />
      {/* Graceful Breathing Deer */}
      <g className="animate-deer-breathe">
        <path
          d="M66 134 L70 90 L62 70 C60 60 76 55 92 58 L120 60 L132 28 L142 21 L139 10 L132 -2 M142 21 L154 25 L150 34 L138 40 L134 68 L130 134 L123 134 L125 88 L89 88 L82 134 Z"
          fill="currentColor"
          fillOpacity="0.34"
        />
      </g>
      <circle cx="158" cy="64" r="2.2" fill="#F5A33B" className="animate-firefly" />
      <ellipse cx="108" cy="137" rx="68" ry="5.5" fill="#529B6B" fillOpacity="0.35" />
    </svg>
  );
}

export function GardenRabbitMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Swaying Tropical grass blades */}
      <path
        d="M14 88 C18 66, 26 52, 36 44 C30 62, 28 74, 30 88 Z"
        fill="#2B6E4B"
        fillOpacity="0.7"
        className="animate-leaf-sway"
      />
      <path
        d="M92 88 C102 68, 114 58, 128 54 C118 70, 110 80, 108 88 Z"
        fill="#529B6B"
        fillOpacity="0.65"
        className="animate-leaf-sway-alt"
      />
      {/* Gentle hopping/resting rabbit silhouette */}
      <g className="animate-rabbit-hop">
        <ellipse cx="64" cy="68" rx="22" ry="15" fill="currentColor" fillOpacity="0.45" />
        <circle cx="42" cy="70" r="6" fill="#FFF6EC" fillOpacity="0.65" />
        <circle cx="82" cy="54" r="10.5" fill="currentColor" fillOpacity="0.48" />
        <ellipse cx="78" cy="36" rx="3.4" ry="12" transform="rotate(-14 78 36)" fill="currentColor" fillOpacity="0.48" />
        <ellipse cx="86" cy="36" rx="3.4" ry="12" transform="rotate(8 86 36)" fill="currentColor" fillOpacity="0.42" />
      </g>
      <ellipse cx="66" cy="87" rx="44" ry="4" fill="#529B6B" fillOpacity="0.32" />
    </svg>
  );
}

