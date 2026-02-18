import { useState, useRef } from 'react';
import { X, ChevronRight, Clock, Music, Film, Eye, Play, ExternalLink } from 'lucide-react';
import { ScrollReveal } from './UIUtils';
import { AudioVisualizer } from './AudioVisualizer';

export const MVDetailPage = ({ work, theme, onClose }) => {
  const [activePhase, setActivePhase] = useState(0);
  const [theaterOpen, setTheaterOpen] = useState(false);

  const phases = work.makingOf || [
    { phase: 'コンセプト', icon: '💡', desc: '楽曲の世界観をヒアリング、ムードボード作成', visual: work.thumbnail },
    { phase: '絵コンテ', icon: '📝', desc: 'シーン構成、カット割り、タイミング設計', visual: work.storyboardImg || work.thumbnail },
    { phase: 'ラフ動画', icon: '🎬', desc: 'キーフレームアニメーション、タイミング調整', visual: work.roughImg || work.thumbnail },
    { phase: '仕上げ', icon: '✨', desc: '彩色、エフェクト、音合わせ、最終レンダリング', visual: work.thumbnail },
  ];

  return (
    <div style={{ minHeight: '100vh', position: 'relative', zIndex: 10, paddingTop: '80px' }}>
      {theaterOpen && <TheaterMode work={work} onClose={() => setTheaterOpen(false)} />}

      {/* Back */}
      <div style={{ position: 'fixed', top: '80px', left: '16px', zIndex: 50 }}>
        <button onClick={onClose}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px',
            background: 'rgba(8,8,8,0.95)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '4px', color: '#888', fontSize: '12px', letterSpacing: '0.1em',
            cursor: 'pointer', backdropFilter: 'blur(8px)', transition: 'all 0.3s',
          }}
          onMouseEnter={e => { e.target.style.color = '#fff'; }}
          onMouseLeave={e => { e.target.style.color = '#888'; }}
        >← Back</button>
      </div>

      {/* Hero banner with play button */}
      <div style={{
        position: 'relative', width: '100%', maxWidth: '900px', margin: '0 auto 60px',
        aspectRatio: '16/9', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer',
      }} onClick={() => setTheaterOpen(true)}>
        <img src={work.thumbnail} alt={work.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5)' }} />
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '16px',
        }}>
          {/* Play button */}
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.6)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)',
            transition: 'all 0.3s', animation: 'pulseGlow 2s ease-in-out infinite',
          }}>
            <Play size={32} fill="#fff" color="#fff" style={{ marginLeft: '4px' }} />
          </div>
          <span style={{ fontSize: '13px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.7)' }}>WATCH MV</span>
        </div>
        {/* Visualizer at bottom */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30px', padding: '0 20px' }}>
          <AudioVisualizer playing={true} color="rgba(255,255,255,0.3)" barCount={64} />
        </div>
      </div>

      {/* MV Info */}
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px' }}>
        <ScrollReveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{
              fontSize: '10px', letterSpacing: '0.2em', padding: '3px 12px',
              border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', color: '#888',
            }}>MUSIC VIDEO</span>
            <span style={{ fontSize: '12px', color: '#555' }}>{work.year}</span>
          </div>
          <h1 style={{
            fontFamily: 'Georgia, serif', fontSize: 'clamp(28px, 5vw, 42px)',
            fontWeight: 300, letterSpacing: '0.08em', color: '#fff', marginBottom: '8px',
          }}>{work.title}</h1>
          {work.titleEn && (
            <p style={{ fontSize: '14px', letterSpacing: '0.15em', color: '#555', marginBottom: '20px' }}>{work.titleEn}</p>
          )}
          <p style={{ fontSize: '14px', lineHeight: 1.8, color: '#888', marginBottom: '24px' }}>{work.longDesc || work.desc}</p>

          {/* Credits */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '12px', padding: '20px', marginBottom: '40px',
            background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px',
          }}>
            {[
              { label: '楽曲', value: work.musicCredit || '—' },
              { label: 'アニメーション', value: work.animCredit || 'Furechi' },
              { label: '尺', value: work.duration || '—' },
              { label: 'ツール', value: work.tools || 'Clip Studio / After Effects' },
            ].map((c, i) => (
              <div key={i}>
                <p style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#555', marginBottom: '4px' }}>{c.label}</p>
                <p style={{ fontSize: '13px', color: '#ccc' }}>{c.value}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Making-of Process */}
        <ScrollReveal delay={0.1}>
          <div style={{ marginBottom: '60px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '30px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fff', opacity: 0.4 }} />
              <h2 style={{ fontSize: '16px', fontWeight: 300, letterSpacing: '0.15em', color: '#fff' }}>制作プロセス</h2>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.06)' }} />
            </div>

            {/* Phase selector */}
            <div style={{ display: 'flex', gap: '0', marginBottom: '24px', position: 'relative' }}>
              {/* Progress line */}
              <div style={{
                position: 'absolute', top: '20px', left: '24px', right: '24px', height: '2px',
                background: 'rgba(255,255,255,0.06)',
              }}>
                <div style={{
                  height: '100%', background: '#fff', opacity: 0.3,
                  width: `${(activePhase / (phases.length - 1)) * 100}%`,
                  transition: 'width 0.5s ease',
                }} />
              </div>
              {phases.map((p, i) => (
                <button key={i} onClick={() => setActivePhase(i)}
                  style={{
                    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                    background: 'none', border: 'none', cursor: 'pointer', position: 'relative', padding: '0',
                  }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '50%', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: '18px',
                    background: activePhase === i ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.03)',
                    border: `2px solid ${activePhase >= i ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.06)'}`,
                    transition: 'all 0.3s', transform: activePhase === i ? 'scale(1.15)' : 'scale(1)',
                  }}>{p.icon}</div>
                  <span style={{
                    fontSize: '10px', letterSpacing: '0.1em',
                    color: activePhase === i ? '#fff' : '#555',
                    transition: 'color 0.3s', whiteSpace: 'nowrap',
                  }}>{p.phase}</span>
                </button>
              ))}
            </div>

            {/* Active phase content */}
            <div style={{
              padding: '24px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
              animation: 'fadeIn 0.4s ease',
            }} key={activePhase}>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{
                  width: '200px', height: '120px', borderRadius: '6px', overflow: 'hidden', flexShrink: 0,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <img src={phases[activePhase].visual} alt={phases[activePhase].phase}
                    style={{
                      width: '100%', height: '100%', objectFit: 'cover',
                      filter: activePhase < phases.length - 1 ? `grayscale(${80 - activePhase * 25}%) brightness(0.7)` : 'none',
                      transition: 'filter 0.5s',
                    }} />
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 300, letterSpacing: '0.1em', color: '#fff', marginBottom: '8px' }}>
                    {phases[activePhase].icon} {phases[activePhase].phase}
                  </h3>
                  <p style={{ fontSize: '13px', lineHeight: 1.7, color: '#888' }}>{phases[activePhase].desc}</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Related works */}
        <ScrollReveal delay={0.2}>
          <div style={{ textAlign: 'center', paddingBottom: '60px' }}>
            <button onClick={onClose}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '12px 32px', background: 'transparent',
                border: '1px solid rgba(255,255,255,0.15)', borderRadius: '0',
                color: '#fff', fontSize: '13px', letterSpacing: '0.15em',
                cursor: 'pointer', transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.05)'; }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; }}
            >
              ← 作品一覧に戻る
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
