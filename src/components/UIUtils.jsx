import { useState, useEffect, useRef } from 'react';

/* GithubIcon */
export const GithubIcon = ({ size = 16, style, strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

/* TypedText */
export const TypedText = ({ text, delay = 0, style }) => {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setStarted(true), delay); return () => clearTimeout(t); }, [delay]);
  useEffect(() => {
    if (!started) return; let i = 0;
    const iv = setInterval(() => { if (i <= text.length) { setDisplayed(text.slice(0, i)); i++; } else clearInterval(iv); }, 80);
    return () => clearInterval(iv);
  }, [started, text]);
  return <span style={style}>{displayed}<span style={{ borderRight: '2px solid #6EE7A0', animation: 'blink 1s step-end infinite', marginLeft: '1px' }} /></span>;
};

/* MouseGlow */
export const MouseGlow = () => {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  useEffect(() => { const h = e => setPos({ x: e.clientX, y: e.clientY }); window.addEventListener('mousemove', h); return () => window.removeEventListener('mousemove', h); }, []);
  return <div style={{ position: 'fixed', pointerEvents: 'none', zIndex: 5, width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.04), transparent 70%)', transform: `translate(${pos.x - 150}px, ${pos.y - 150}px)`, transition: 'transform 0.15s ease-out' }} />;
};

/* ScrollReveal */
export const ScrollReveal = ({ children, delay = 0, style }) => {
  const ref = useRef(null); const [vis, setVis] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.12 }); if (ref.current) o.observe(ref.current); return () => o.disconnect(); }, []);
  return <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(30px)', transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`, ...style }}>{children}</div>;
};

/* TiltCard */
export const TiltCard = ({ children, className, style, onClick }) => {
  const ref = useRef(null); const [tilt, setTilt] = useState({ x: 0, y: 0 }); const [hov, setHov] = useState(false);
  const hm = e => { if (!ref.current) return; const r = ref.current.getBoundingClientRect(); setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 8 }); };
  return (
    <div ref={ref} onMouseMove={hm} onMouseEnter={() => setHov(true)} onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHov(false); }} onClick={onClick} className={className} style={{ perspective: '800px', ...style }}>
      <div style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hov ? 1.02 : 1})`, transition: 'transform 0.15s ease', height: '100%' }}>{children}</div>
    </div>
  );
};


/* SectionDivider */
export const SectionDivider = ({ theme, variant = 'default' }) => {
  if (variant === 'wave') return <svg viewBox="0 0 1200 40" style={{ width: '100%', display: 'block' }} preserveAspectRatio="none"><path d="M0 20 Q150 0 300 20 Q450 40 600 20 Q750 0 900 20 Q1050 40 1200 20" fill="none" stroke={theme.border} strokeWidth="1" /></svg>;
  return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '24px 0' }}><div style={{ flex: 1, maxWidth: '120px', height: '1px', background: `linear-gradient(to right, transparent, ${theme.border})` }} /><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: theme.accent, opacity: 0.4 }} /><div style={{ flex: 1, maxWidth: '120px', height: '1px', background: `linear-gradient(to left, transparent, ${theme.border})` }} /></div>;
};
