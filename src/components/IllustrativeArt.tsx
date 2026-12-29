import { motion } from 'motion/react';

export function SeekAndSaveIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Shimmering diagonal warm amber sunbeam */}
      <polygon
        points="200,0 280,0 130,180 40,180"
        fill="url(#sunRayGrad)"
        className="animate-sunbeam"
      />
      <defs>
        <linearGradient id="sunRayGrad" x1="230" y1="0" x2="90" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5A33B" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F07824" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Lush Swaying Tropical palm & fern clusters */}
      <path
        d="M0 180 C16 122 48 92 86 76 C62 122 50 150 52 180 Z"
        fill="#225B40"
        className="animate-leaf-sway"
      />
      <path
        d="M28 180 C48 140 76 124 110 116 C86 146 74 164 72 180 Z"
        fill="#529B6B"
        fillOpacity="0.88"
        className="animate-leaf-sway-alt"
      />
      <path
        d="M280 180 C264 134 240 112 214 98 C236 132 244 156 242 180 Z"
        fill="#2B6E4B"
        fillOpacity="0.9"
        className="animate-leaf-sway"
      />

      {/* Peaceful rabbit gently hopping in foreground grass */}
      <g className="animate-rabbit-hop">
        <ellipse cx="118" cy="158" rx="13" ry="9" fill="#F9C68D" fillOpacity="0.85" />
        <circle cx="106" cy="159" r="3.5" fill="#FFF6EC" />
        <circle cx="129" cy="150" r="6.5" fill="#F9C68D" fillOpacity="0.88" />
        <ellipse cx="127" cy="140" rx="2.2" ry="7" transform="rotate(-12 127 140)" fill="#F9C68D" />
        <ellipse cx="132" cy="140" rx="2.2" ry="7" transform="rotate(10 132 140)" fill="#F9C68D" />
      </g>

      {/* Dotted trail leading butterfly toward light */}
      <motion.path
        d="M64 128 C105 112 138 88 176 54"
        stroke="#93D3A3"
        strokeOpacity="0.78"
        strokeWidth="1.6"
        strokeDasharray="3 5"
        strokeLinecap="round"
        animate={{ strokeDashoffset: [0, -16] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
      />

      {/* Glowing amber motes */}
      <circle cx="152" cy="112" r="2.2" fill="#F5A33B" className="animate-firefly" />
      <circle cx="212" cy="64" r="2.5" fill="#93D3A3" className="animate-firefly" />

      {/* Butterfly hovering and fluttering toward the warm light ray */}
      <motion.g
        animate={{ y: [0, -6, 0], x: [0, 4, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <g transform="translate(182 42) rotate(-18)">
          <g className="animate-wing">
            <path
              d="M0 10 C-14 -4 -26 0 -22 12 C-19 21 -6 17 0 13 Z"
              fill="#F5A33B"
            />
            <path
              d="M0 10 C14 -4 26 0 22 12 C19 21 6 17 0 13 Z"
              fill="#93D3A3"
            />
          </g>
          <line x1="0" y1="3" x2="0" y2="20" stroke="#FFF6EC" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </motion.g>
    </svg>
  );
}

export function NobodyGrowsAloneIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Deep emerald & amber botanical glow */}
      <circle cx="140" cy="92" r="68" fill="#173B2C" fillOpacity="0.65" />
      <circle
        cx="140"
        cy="92"
        r="54"
        stroke="#93D3A3"
        strokeOpacity="0.5"
        strokeDasharray="3 5"
        className="animate-orbit-slow"
        style={{ transformOrigin: '140px 92px' }}
      />

      {/* Interwoven organic tropical botanical stems */}
      <path
        d="M66 156 C86 112 114 96 140 60 C166 96 194 112 214 156"
        stroke="#93D3A3"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M92 152 C108 118 134 106 168 78"
        stroke="#F5A33B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M188 152 C172 118 146 106 112 78"
        stroke="#529B6B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Swaying Leaves growing outward in unity */}
      <path
        d="M140 60 C124 44 124 28 140 16 C156 28 156 44 140 60 Z"
        fill="#F5A33B"
        fillOpacity="0.92"
        className="animate-leaf-sway"
      />
      <path
        d="M108 82 C88 78 78 62 84 48 C100 50 108 66 108 82 Z"
        fill="#529B6B"
        fillOpacity="0.92"
        className="animate-leaf-sway-alt"
      />
      <path
        d="M172 82 C192 78 202 62 196 48 C180 50 172 66 172 82 Z"
        fill="#93D3A3"
        fillOpacity="0.92"
        className="animate-leaf-sway"
      />
      <motion.circle
        cx="140"
        cy="96"
        r="5"
        fill="#F07824"
        animate={{ scale: [1, 1.35, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export function TropicalCornerFoliage({
  side = 'left',
  className = '',
}: {
  side?: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      className={`${side === 'right' ? '-scale-x-100' : ''} ${className}`}
    >
      {/* Multi-layered lush swaying tropical palm & banana fronds */}
      <path
        d="M0 260 C14 162 66 96 168 40 C124 124 98 188 102 260 Z"
        fill="#173B2C"
        fillOpacity="0.82"
        className="animate-leaf-sway"
      />
      <path
        d="M0 260 C28 185 82 142 184 114 C128 164 94 206 88 260 Z"
        fill="#2B6E4B"
        fillOpacity="0.72"
        className="animate-leaf-sway-alt"
      />
      <path
        d="M0 260 C48 205 110 178 214 168 C154 204 112 228 96 260 Z"
        fill="#529B6B"
        fillOpacity="0.62"
        className="animate-leaf-sway"
      />
      <path
        d="M16 260 C18 204 42 152 84 102 C64 156 58 206 60 260 Z"
        fill="#93D3A3"
        fillOpacity="0.38"
        className="animate-leaf-sway-alt"
      />
      <circle cx="168" cy="40" r="5" fill="#F5A33B" className="animate-firefly" />
      <circle
        cx="186"
        cy="114"
        r="4"
        fill="#F07824"
        className="animate-firefly"
        style={{ animationDelay: '1.1s' }}
      />
      <circle
        cx="128"
        cy="154"
        r="3"
        fill="#93D3A3"
        className="animate-firefly"
        style={{ animationDelay: '1.9s' }}
      />
    </svg>
  );
}
