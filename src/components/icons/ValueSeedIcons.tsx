interface ValueIconProps {
  index: number;
  className?: string;
}

export function ValueSeedIcon({ index, className = 'w-11 h-11' }: ValueIconProps) {
  const strokeOrange = '#F79D4E';
  const strokeLeaf = '#7AD397';
  const common = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: strokeOrange,
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (index) {
    case 0: // Christ-centred living
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="20" stroke={strokeLeaf} strokeOpacity="0.8" />
          <line x1="32" y1="15" x2="32" y2="49" />
          <line x1="20" y1="27" x2="44" y2="27" />
        </svg>
      );
    case 1: // Love for Scripture
      return (
        <svg {...common}>
          <path d="M32 20 C24 14, 12 16, 8 20 L8 48 C14 44, 24 44, 32 50 C40 44, 50 44, 56 48 L56 20 C52 16, 40 14, 32 20 Z" />
          <line x1="32" y1="20" x2="32" y2="50" stroke={strokeLeaf} />
        </svg>
      );
    case 2: // Soul-winning
      return (
        <svg {...common}>
          <path d="M32 10 C38 20, 44 26, 44 34 A12 12 0 1 1 20 34 C20 26, 26 20, 32 10 Z" />
          <circle cx="32" cy="36" r="4" fill={strokeOrange} fillOpacity="0.32" />
        </svg>
      );
    case 3: // Prayer
      return (
        <svg {...common}>
          <path d="M24 50 C20 40, 28 34, 24 22" />
          <path d="M32 52 C28 38, 36 30, 32 14" />
          <path d="M40 50 C36 40, 44 34, 40 22" />
          <line x1="18" y1="54" x2="46" y2="54" stroke={strokeLeaf} />
        </svg>
      );
    case 4: // Spiritual growth
      return (
        <svg {...common}>
          <line x1="32" y1="52" x2="32" y2="22" stroke={strokeLeaf} />
          <path d="M32 34 C20 32, 16 24, 18 16 C26 16, 30 24, 32 34 Z" fill={strokeLeaf} fillOpacity="0.25" />
          <path d="M32 28 C44 26, 48 18, 46 10 C38 10, 34 18, 32 28 Z" />
        </svg>
      );
    case 5: // Genuine fellowship
      return (
        <svg {...common}>
          <circle cx="24" cy="32" r="13" />
          <circle cx="40" cy="32" r="13" stroke={strokeLeaf} />
        </svg>
      );
    case 6: // Brotherhood
      return (
        <svg {...common}>
          <circle cx="32" cy="18" r="6" />
          <circle cx="19" cy="42" r="6" />
          <circle cx="45" cy="42" r="6" />
          <path d="M28 23 L22 36 M36 23 L42 36 M25 42 L39 42" stroke={strokeLeaf} />
        </svg>
      );
    case 7: // Accountability
      return (
        <svg {...common}>
          <path d="M16 48 L44 16" />
          <path d="M48 48 L20 16" stroke={strokeLeaf} />
          <circle cx="32" cy="32" r="4" fill={strokeOrange} />
        </svg>
      );
    case 8: // Humility
      return (
        <svg {...common}>
          <path d="M22 54 C22 34, 30 20, 44 16" stroke={strokeLeaf} />
          <ellipse cx="42" cy="18" rx="6" ry="3" transform="rotate(-25 42 18)" />
          <ellipse cx="36" cy="24" rx="5" ry="2.5" transform="rotate(-35 36 24)" />
        </svg>
      );
    case 9: // Service
      return (
        <svg {...common}>
          <path d="M14 34 L50 34 L44 50 L20 50 Z" />
          <path d="M32 14 L32 28" stroke={strokeLeaf} />
          <path d="M26 22 L32 28 L38 22" stroke={strokeLeaf} />
        </svg>
      );
    case 10: // Generosity
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="10" fill={strokeOrange} fillOpacity="0.22" />
          <path d="M32 10 L32 16 M32 48 L32 54 M10 32 L16 32 M48 32 L54 32 M17 17 L21 21 M43 43 L47 47 M47 17 L43 21 M21 43 L17 47" />
        </svg>
      );
    default: // Mutual encouragement
      return (
        <svg {...common}>
          <path d="M14 42 Q23 28 32 42 T50 42" />
          <path d="M14 26 Q23 12 32 26 T50 26" stroke={strokeLeaf} />
        </svg>
      );
  }
}
