/* ENERGY CAN SVG */

export const EnergyCan = ({ color, small }) => {
  const scale = small ? 0.65 : 1;
  const w = Math.round(30 * scale);
  const h = Math.round(56 * scale);
  // Unique gradient IDs per color to avoid conflicts
  const uid = color.replace('#', '');
  return (
    <svg width={w} height={h} viewBox="0 0 30 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Can body cylindrical gradient */}
        <linearGradient id={`cb-${uid}`} x1="3" y1="0" x2="27" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0a0a0a" />
          <stop offset="18%" stopColor="#1a1a1a" />
          <stop offset="35%" stopColor="#222" />
          <stop offset="50%" stopColor="#282828" />
          <stop offset="65%" stopColor="#1e1e1e" />
          <stop offset="85%" stopColor="#111" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
        {/* Specular highlight */}
        <linearGradient id={`sp-${uid}`} x1="8" y1="0" x2="22" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="30%" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="55%" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* Top rim metallic */}
        <linearGradient id={`tr-${uid}`} x1="5" y1="4" x2="25" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#666" />
          <stop offset="25%" stopColor="#bbb" />
          <stop offset="50%" stopColor="#ddd" />
          <stop offset="75%" stopColor="#aaa" />
          <stop offset="100%" stopColor="#555" />
        </linearGradient>
        {/* Claw glow */}
        <filter id={`gw-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" />
        </filter>
      </defs>

      {/* === CAN BODY === */}
      <rect x="3" y="7" width="24" height="42" rx="1.5" fill={`url(#cb-${uid})`} />

      {/* Specular highlight strip */}
      <rect x="3" y="7" width="24" height="42" rx="1.5" fill={`url(#sp-${uid})`} />

      {/* Subtle vertical edge darkening */}
      <rect x="3" y="7" width="3" height="42" fill="#000" opacity="0.3" rx="1.5" />
      <rect x="24" y="7" width="3" height="42" fill="#000" opacity="0.2" rx="1.5" />

      {/* === TOP RIM (silver, elliptical) === */}
      <ellipse cx="15" cy="7.5" rx="12" ry="4" fill="#444" />
      <ellipse cx="15" cy="7" rx="12" ry="4" fill={`url(#tr-${uid})`} />
      {/* Inner rim */}
      <ellipse cx="15" cy="7" rx="9.5" ry="2.8" fill="#999" />
      <ellipse cx="15" cy="6.8" rx="8.5" ry="2.3" fill="#777" />
      {/* Pull tab */}
      <ellipse cx="15" cy="6.5" rx="4" ry="1.3" fill="none" stroke="#aaa" strokeWidth="0.6" />
      <rect x="14.2" y="4" width="1.6" height="2.5" rx="0.8" fill="#aaa" opacity="0.9" />
      {/* Tab rivet */}
      <circle cx="15" cy="6.5" r="0.7" fill="#888" />

      {/* === BOTTOM RIM === */}
      <ellipse cx="15" cy="49" rx="12" ry="3.5" fill="#222" />
      <ellipse cx="15" cy="49.3" rx="11" ry="2.8" fill="#333" />

      {/* === MONSTER CLAW MARK (3 scratches forming M) === */}
      {/* Glow layer behind */}
      <g filter={`url(#gw-${uid})`} opacity="0.5">
        <path d="M9 18 L7.5 38 L10 35 L11 38" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M13 16 L12 38 L15 34 L16 38" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M19 18 L17 38 L20 35 L21.5 38" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {/* Main claw strokes */}
      <path d="M9 18 L7.5 38 L10 35 L11 38" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill={color} opacity="0.9" />
      <path d="M13 16 L12 38 L15 34 L16 38" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill={color} opacity="0.9" />
      <path d="M19 18 L17 38 L20 35 L21.5 38" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill={color} opacity="0.9" />
      {/* Claw scratch highlight (sharp light edges) */}
      <path d="M9.5 19 L8.2 36" stroke="#fff" strokeWidth="0.3" opacity="0.3" strokeLinecap="round" />
      <path d="M13.5 17 L12.5 36" stroke="#fff" strokeWidth="0.3" opacity="0.3" strokeLinecap="round" />
      <path d="M19.5 19 L17.5 36" stroke="#fff" strokeWidth="0.3" opacity="0.3" strokeLinecap="round" />

      {/* === CONDENSATION DROPLETS (tiny detail) === */}
      <circle cx="7" cy="30" r="0.5" fill="#fff" opacity="0.15" />
      <circle cx="6.5" cy="34" r="0.4" fill="#fff" opacity="0.12" />
      <circle cx="23" cy="26" r="0.45" fill="#fff" opacity="0.1" />
      <circle cx="24" cy="32" r="0.35" fill="#fff" opacity="0.12" />
      <circle cx="7" cy="22" r="0.3" fill="#fff" opacity="0.1" />
      <circle cx="23.5" cy="38" r="0.4" fill="#fff" opacity="0.08" />

      {/* === AMBIENT REFLECTION on body === */}
      <rect x="19" y="9" width="1.8" height="36" rx="0.9" fill="#fff" opacity="0.04" />
    </svg>
  );
};
