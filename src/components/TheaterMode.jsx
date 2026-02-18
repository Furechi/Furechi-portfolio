import { useState, useEffect, useRef } from 'react';
import { X, Play } from 'lucide-react';

export const TheaterMode = ({ work, onClose }) => {
  const [loaded, setLoaded] = useState(false);
  const [showInfo, setShowInfo] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowInfo(false), 4000);
    document.body.style.overflow = 'hidden';
    return () => { clearTimeout(timer); document.body.style.overflow = ''; };
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200, background: '#000',
      animation: 'theaterOpen 0.5s ease forwards',
    }}>
      {/* Close button */}
      <button onClick={onClose}
        style={{
          position: 'absolute', top: '20px', right: '20px', zIndex: 210,
          width: '44px', height: '44px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
          color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)', transition: 'all 0.3s',
        }}
        onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.2)'; }}
        onMouseLeave={e => { e.target.style.background = 'rgba(255,255,255,0.1)'; }}
      >
        <X size={20} />
      </button>

      {/* Video area */}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '60px 20px 100px',
      }}>
        {work.youtubeId ? (
          <div style={{ width: '100%', maxWidth: '1100px', aspectRatio: '16/9', position: 'relative' }}>
            {!loaded && (
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#111',
              }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.2)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
              </div>
            )}
            <iframe
              src={`https://www.youtube.com/embed/${work.youtubeId}?autoplay=1&rel=0`}
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: '8px' }}
              allow="autoplay; encrypted-media; fullscreen"
              onLoad={() => setLoaded(true)}
            />
          </div>
        ) : work.videoUrl ? (
          <video src={work.videoUrl} controls autoPlay
            style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '8px' }} />
        ) : (
          <div style={{ textAlign: 'center', color: '#888' }}>
            <Film size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <p style={{ fontSize: '14px' }}>動画プレビュー準備中</p>
          </div>
        )}
      </div>

      {/* Bottom info bar */}
      <div
        onMouseEnter={() => setShowInfo(true)}
        onMouseLeave={() => setShowInfo(false)}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 210,
          padding: '20px 24px', cursor: 'default',
          background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
          opacity: showInfo ? 1 : 0, transition: 'opacity 0.5s ease',
        }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            {work.category === 'mv' && (
              <span style={{
                fontSize: '10px', letterSpacing: '0.15em', padding: '3px 10px',
                border: '1px solid rgba(255,255,255,0.3)', borderRadius: '20px', color: '#fff',
              }}>MV</span>
            )}
            <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '20px', color: '#fff', fontWeight: 300, letterSpacing: '0.1em' }}>
              {work.title}
            </h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {work.musicCredit && (
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Music size={12} /> {work.musicCredit}
              </span>
            )}
            {work.duration && (
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={12} /> {work.duration}
              </span>
            )}
            {work.year && <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{work.year}</span>}
          </div>
          {/* Mini visualizer */}
          <div style={{ height: '20px', marginTop: '12px', opacity: 0.6 }}>
            <AudioVisualizer playing={true} color="rgba(255,255,255,0.6)" barCount={48} />
          </div>
        </div>
      </div>
    </div>
  );
};
