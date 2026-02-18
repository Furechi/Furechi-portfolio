import { useEffect, useRef } from 'react';

/* CODE RAIN */
export const CodeRain = () => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const chars = '01{}[]<>=/;:()+-*&|#@'.split('');
    const fontSize = 14; const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1).map(() => Math.random() * -50);
    const draw = () => {
      ctx.fillStyle = 'rgba(10, 15, 13, 0.08)'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(110, 231, 160, 0.12)'; ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.98) drops[i] = 0;
        drops[i] += 0.3;
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    const hr = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', hr);
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener('resize', hr); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, zIndex: 0, opacity: 0.6 }} />;
};

/* HERO BACKGROUND VIDEO */
export const HeroBgVideo = ({ src, poster }) => (
  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
    <video src={src} poster={poster} autoPlay muted loop playsInline
      style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) brightness(0.25) contrast(1.2)' }} />
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,8,8,0.4) 0%, rgba(8,8,8,0.7) 50%, #080808 100%)' }} />
    {/* Film grain */}
    <div style={{ position: 'absolute', inset: 0, opacity: 0.15, mixBlendMode: 'overlay', backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
  </div>
);
