import { useState, useEffect, useRef } from 'react';

export const AudioVisualizer = ({ playing, color = '#fff', barCount = 32, style }) => {
  const [bars, setBars] = useState(() => Array(barCount).fill(0).map(() => Math.random() * 0.3));
  const animRef = useRef(null);
  const playingRef = useRef(playing);

  useEffect(() => { playingRef.current = playing; }, [playing]);

  useEffect(() => {
    let mounted = true;
    const animate = () => {
      if (!mounted) return;
      if (playingRef.current) {
        setBars(prev => prev.map((_, i) => {
          const base = Math.sin(Date.now() * 0.003 + i * 0.5) * 0.3 + 0.4;
          const random = Math.random() * 0.3;
          return base + random;
        }));
      } else {
        setBars(prev => prev.map(v => v * 0.92));
      }
      animRef.current = requestAnimationFrame(animate);
    };
    animate();
    return () => { mounted = false; cancelAnimationFrame(animRef.current); };
  }, []);

  return (
    <svg viewBox={`0 0 ${barCount * 6} 40`} style={{ width: '100%', height: '100%', ...style }}>
      {bars.map((h, i) => (
        <rect key={i} x={i * 6} y={40 - h * 40} width="4" height={h * 40}
          fill={color} opacity={0.5 + h * 0.3} rx="1" />
      ))}
    </svg>
  );
};
