/* SVG ILLUSTRATIONS */

export const InkBrush = ({ style }) => (
  <svg viewBox="0 0 300 60" style={style} fill="none">
    <path d="M5 30 Q30 5 60 28 Q90 50 120 25 Q150 5 180 32 Q210 55 240 22 Q270 5 295 30"
      stroke="rgba(255,255,255,0.06)" strokeWidth="3" strokeLinecap="round"
      style={{ strokeDasharray: 600, strokeDashoffset: 600, animation: 'brushDraw 3s ease forwards' }} />
  </svg>
);

export const InkDrop = ({ x, y, delay, size = 1 }) => (
  <div style={{ position: 'absolute', left: x, top: y, opacity: 0, animation: `inkSplat 0.6s ease ${delay}s forwards` }}>
    <svg width={20 * size} height={20 * size} viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="6" fill="rgba(255,255,255,0.04)" />
      <circle cx="14" cy="6" r="2" fill="rgba(255,255,255,0.03)" />
      <circle cx="5" cy="13" r="1.5" fill="rgba(255,255,255,0.02)" />
    </svg>
  </div>
);

export const YarnBall = ({ color, size, style }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" style={style}>
    <defs><radialGradient id={`yb-${color.replace('#','')}`} cx="35%" cy="35%"><stop offset="0%" stopColor={color} stopOpacity="0.5" /><stop offset="100%" stopColor={color} stopOpacity="0.2" /></radialGradient></defs>
    <circle cx="40" cy="40" r="32" fill={`url(#yb-${color.replace('#','')})`} />
    <ellipse cx="40" cy="40" rx="28" ry="14" fill="none" stroke={color} strokeWidth="0.8" opacity="0.3" transform="rotate(-20 40 40)" />
    <ellipse cx="40" cy="40" rx="26" ry="16" fill="none" stroke={color} strokeWidth="0.8" opacity="0.25" transform="rotate(25 40 40)" />
    <ellipse cx="40" cy="40" rx="24" ry="18" fill="none" stroke={color} strokeWidth="0.8" opacity="0.2" transform="rotate(60 40 40)" />
    <path d="M65 50 Q75 45 80 55 Q78 62 72 58" fill="none" stroke={color} strokeWidth="1" opacity="0.4" strokeLinecap="round" />
  </svg>
);

export const KnittingNeedle = ({ style }) => (
  <svg width="120" height="12" viewBox="0 0 120 12" style={style}>
    <line x1="0" y1="6" x2="110" y2="6" stroke="#E8A0A0" strokeWidth="2.5" strokeLinecap="round" opacity="0.25" />
    <circle cx="115" cy="6" r="4" fill="#E8A0A0" opacity="0.2" />
  </svg>
);

export const ThreadParticle = ({ delay, x }) => (
  <div style={{ position: 'absolute', left: x, top: '-20px', opacity: 0, animation: `threadFall 8s linear ${delay}s infinite` }}>
    <svg width="30" height="40" viewBox="0 0 30 40">
      <path d="M15 0 Q5 10 20 20 Q8 30 15 40" fill="none" stroke="#E8A0A0" strokeWidth="1" opacity="0.2" strokeLinecap="round" />
    </svg>
  </div>
);
