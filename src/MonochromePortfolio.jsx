
import { useState, useEffect, useRef, useCallback } from 'react';
import { Youtube, Instagram, Twitter, ShoppingBag, Palette, Heart, Code, ExternalLink, Play, X, ChevronRight, Clock, Music, Film, Eye } from 'lucide-react';


// Components
import { InkBrush, InkDrop, YarnBall, KnittingNeedle, ThreadParticle } from './components/SvgIllustrations';
import { AudioVisualizer } from './components/AudioVisualizer';
import { TheaterMode } from './components/TheaterMode';
import { MVDetailPage } from './components/MVDetailPage';
import { CodeRain, HeroBgVideo } from './components/BackgroundEffects';
import { GithubIcon, TypedText, MouseGlow, ScrollReveal, TiltCard, SectionDivider } from './components/UIUtils';
import { EnergyCan } from './components/EnergyCan';
import { CommitGarden } from './components/CommitGarden';

// Hooks & Data
import { useNotionData } from './hooks/useNotionData';
import {
  fallback_illustrationWorks, fallback_comingSoonWorks,
  fallback_handmadeWorks, fallback_devProjects, themeStyles,
} from './data/siteData';

// Styles
import './styles/animations.css';

export default function MonochromePortfolio() {
  const [activeTab, setActiveTab] = useState('illustration');
  const [hoveredWork, setHoveredWork] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [playingVideo, setPlayingVideo] = useState(null);
  const [avatarHovered, setAvatarHovered] = useState(false);
  const [detailProject, setDetailProject] = useState(null);
  const [tabTransition, setTabTransition] = useState(false);
  const [theaterWork, setTheaterWork] = useState(null);
  const [mvDetailWork, setMvDetailWork] = useState(null);
  const containerRef = useRef(null);
  const videoRefs = useRef({});

  /* ---- IoT Demo States ---- */
  const [showCode1, setShowCode1] = useState(false);
  const [showCode2, setShowCode2] = useState(false);
  const [showCode3, setShowCode3] = useState(false);
  const [showCode4, setShowCode4] = useState(false);
  const [activeChart, setActiveChart] = useState('weekday');
  const [activeType, setActiveType] = useState('B');
  const [selRegion, setSelRegion] = useState('関東');
  const [selPref, setSelPref] = useState('東京都');

  const switchTab = useCallback((tab) => {
    if (tab === activeTab) return;
    setTabTransition(true);
    setTimeout(() => { setActiveTab(tab); setTabTransition(false); setMvDetailWork(null); window.scrollTo({ top: 0, behavior: 'instant' }); }, 300);
  }, [activeTab]);

  /* ---- NOTION DATA (フォールバック付き) ---- */
  const notion = useNotionData();

  /* ---- STATIC FALLBACK DATA ---- */

  /* ---- DATA (Notion優先 → フォールバック) ---- */
  const illustrationWorks = notion.illustrations || fallback_illustrationWorks;
  const comingSoonWorks   = notion.comingSoon    || fallback_comingSoonWorks;
  const handmadeWorks     = notion.handmade      || fallback_handmadeWorks;
  const devProjects       = notion.projects      || fallback_devProjects;

  const illustrationSocials = [
    { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/@your-channel' },
    { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/furechi_draw/' },
    { name: 'X', icon: Twitter, url: 'https://twitter.com/your-illust-account' },
  ];
  const handmadeSocials = [
    { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/furechi_knit/' },
    { name: 'minne', icon: ShoppingBag, url: 'https://minne.com/@your-shop' },
  ];

  const filteredWorks = activeFilter === 'all' ? illustrationWorks : illustrationWorks.filter(w => w.category === activeFilter);
  const featuredMV = illustrationWorks.find(w => w.featured && w.category === 'mv');
  const isHandmade = activeTab === 'handmade';
  const isDev = activeTab === 'dev';

  const theme = themeStyles[activeTab];
  const fontFamily = isDev ? '"SF Mono","Fira Code","Consolas",monospace' : isHandmade ? '"Helvetica Neue",sans-serif' : 'Georgia, serif';
  const heroSubtitle = isDev ? '—— コードで形にする、もうひとつの創作' : isHandmade ? '—— 手のぬくもりを、糸にのせて' : '—— 静寂の中に、線と動きを灯す';

  return (
    <div ref={containerRef} className="min-h-screen overflow-x-hidden relative transition-all duration-700"
      style={{ background: theme.bg, color: theme.text, fontFamily, opacity: tabTransition ? 0 : 1, transition: 'opacity 0.3s ease, background 0.7s ease, color 0.7s ease' }}>

      {/* STYLES */}
      {/* Styles: ./styles/animations.css */}

      {/* THEATER MODE OVERLAY */}
      {theaterWork && <TheaterMode work={theaterWork} onClose={() => setTheaterWork(null)} />}

      {/* BACKGROUND EFFECTS */}
      {isDev && !detailProject && <CodeRain />}
      {isDev && <div className="fixed inset-0 pointer-events-none z-0" style={{ backgroundImage: 'linear-gradient(rgba(110,231,160,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,160,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px', animation: 'gridGlow 6s ease-in-out infinite' }} />}
      {activeTab === 'illustration' && !mvDetailWork && <MouseGlow />}
      {activeTab === 'illustration' && (
        <div className="fixed inset-0 pointer-events-none z-1 overflow-hidden">
          <InkBrush style={{ position: 'absolute', top: '15%', left: '-5%', width: '50%', opacity: 0.5 }} />
          <InkBrush style={{ position: 'absolute', bottom: '20%', right: '-5%', width: '40%', opacity: 0.4, transform: 'scaleX(-1)' }} />
          {[{ x: '10%', y: '25%', d: 0.5, s: 1.5 }, { x: '85%', y: '15%', d: 1.2, s: 1 }, { x: '70%', y: '60%', d: 2.0, s: 1.2 }, { x: '20%', y: '75%', d: 0.8, s: 0.8 }].map((d, i) => <InkDrop key={i} x={d.x} y={d.y} delay={d.d} size={d.s} />)}
        </div>
      )}
      {activeTab === 'illustration' && <div className="fixed inset-0 pointer-events-none opacity-20 z-40" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, mixBlendMode: 'overlay' }} />}
      {isHandmade && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          {[...Array(6)].map((_, i) => <div key={i} className="absolute rounded-full" style={{ width: `${100 + i * 50}px`, height: `${100 + i * 50}px`, background: ['#FFB5BA', '#B5D8FF', '#C5FFB5', '#FFE5B5', '#E5B5FF', '#B5FFE5'][i], opacity: 0.15, left: `${10 + i * 15}%`, top: `${20 + (i % 3) * 30}%`, animation: `float ${5 + i}s ease-in-out infinite`, animationDelay: `${i * 0.5}s` }} />)}
          <YarnBall color="#FFB5BA" size={90} style={{ position: 'absolute', top: '12%', right: '8%', animation: 'floatGentle 7s ease-in-out infinite' }} />
          <YarnBall color="#B5D8FF" size={60} style={{ position: 'absolute', bottom: '20%', left: '5%', animation: 'floatGentle 9s ease-in-out 1s infinite' }} />
          <YarnBall color="#FFE5B5" size={45} style={{ position: 'absolute', top: '55%', right: '15%', animation: 'floatGentle 6s ease-in-out 2s infinite' }} />
          <KnittingNeedle style={{ position: 'absolute', top: '8%', left: '12%', transform: 'rotate(-25deg)' }} />
          <KnittingNeedle style={{ position: 'absolute', bottom: '15%', right: '10%', transform: 'rotate(15deg)' }} />
          {[...Array(8)].map((_, i) => <ThreadParticle key={i} delay={i * 2.5} x={`${8 + i * 12}%`} />)}
        </div>
      )}

      {/* TAB SWITCHER */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex rounded-full p-1"
        style={{ background: isDev ? 'rgba(10,15,13,0.95)' : isHandmade ? 'rgba(255,255,255,0.92)' : 'rgba(20,20,20,0.92)', border: `1px solid ${theme.border}`, backdropFilter: 'blur(12px)', boxShadow: isDev ? '0 0 30px rgba(110,231,160,0.08)' : isHandmade ? '0 4px 20px rgba(232,160,160,0.15)' : '0 4px 20px rgba(0,0,0,0.3)' }}>
        {[
          { key: 'dev', icon: Code, label: 'Dev', activeBg: '#6EE7A0', activeColor: '#0A0F0D' },
          { key: 'illustration', icon: Palette, label: 'イラスト・MV', activeBg: '#fff', activeColor: '#000' },
          { key: 'handmade', icon: Heart, label: '編み物', activeBg: '#E8A0A0', activeColor: '#fff' },
        ].map(tab => (
          <button key={tab.key} onClick={() => switchTab(tab.key)}
            className="flex items-center gap-1.5 px-3 sm:px-5 py-2 sm:py-3 rounded-full transition-all duration-300"
            style={{ background: activeTab === tab.key ? tab.activeBg : 'transparent', color: activeTab === tab.key ? tab.activeColor : theme.muted, boxShadow: activeTab === tab.key ? `0 0 12px ${tab.activeBg}33` : 'none' }}>
            <tab.icon size={14} />
            <span className="text-xs tracking-wider hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ============================================================
         MV DETAIL PAGE (illustration tab)
         ============================================================ */}
      {mvDetailWork && activeTab === 'illustration' ? (
        <MVDetailPage work={mvDetailWork} theme={theme} onClose={() => { setMvDetailWork(null); window.scrollTo({ top: 0, behavior: 'instant' }); }} />

      /* ============================================================
         DEV DETAIL PAGE — Full Case Study
         ============================================================ */
      ) : detailProject ? (
        <div className="relative z-10 min-h-screen pt-20 pb-16" style={{ fontFamily: '"SF Mono","Fira Code","Consolas",monospace' }}>
          {/* Back button */}
          <div className="fixed top-20 left-4 sm:left-8 z-50">
            <button onClick={() => setDetailProject(null)} className="flex items-center gap-2 px-4 py-2 rounded text-xs tracking-wider transition-all duration-300 hover:gap-3" style={{ background: 'rgba(10,15,13,0.95)', border: '1px solid rgba(110,231,160,0.2)', color: '#6EE7A0', backdropFilter: 'blur(8px)' }}>← Back</button>
          </div>

          {/* ===== PORTFOLIO SITE CASE STUDY ===== */}
          {detailProject.id === 1 && (<>
          <header className="px-4 sm:px-6 md:px-12 pt-14 pb-6 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-sm" style={{ background: '#6EE7A0' }} />
                <span className="text-xs tracking-widest" style={{ color: '#3D5C4A' }}>CASE STUDY</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.15)' }} />
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wider mb-4" style={{ color: '#6EE7A0' }}>
                Portfolio Site
              </h1>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: '#6B8F7B' }}>
                AI協業で制作したマルチタブ・ポートフォリオサイト — React + Tailwind CSS
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs tracking-widest mb-6" style={{ color: '#3D5C4A' }}>
                {[['期間','2025年2月（約2週間）'],['種別','個人制作'],['役割','企画・設計・AI協業開発']].map(([k,v]) => (
                  <span key={k}><span style={{ color: '#3D5C4A' }}>{k}: </span><span style={{ color: '#6B8F7B' }}>{v}</span></span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {['React','Tailwind CSS','Vite','Claude AI','GitHub Pages','SVG Animation'].map(t =>
                  <span key={t} className="text-xs px-3 py-1.5 tracking-wider" style={{ color: '#6EE7A0', border: '1px solid rgba(110,231,160,0.15)', borderRadius: '2px' }}>{t}</span>
                )}
              </div>
              <div className="mt-8 h-px w-full" style={{ background: 'linear-gradient(to right, rgba(110,231,160,0.4), transparent)' }} />
            </ScrollReveal>
          </header>

          {/* SUMMARY */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="p-5 sm:p-6 rounded" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.15)' }}>
                <p className="text-xs tracking-widest mb-4" style={{ color: '#3D5C4A' }}>SUMMARY</p>
                <p className="text-sm leading-loose" style={{ color: '#C8D6CF' }}>
                  イラスト・MV制作、手編み作品、Web開発の3つの活動を
                  <span style={{ color: '#6EE7A0' }}>1つのサイトに統合したマルチタブ・ポートフォリオ</span>。
                  Claude AIとの対話型開発により約2週間で完成。タブごとに異なるビジュアルテーマを持ち、
                  各活動の世界観を損なわずに1つのサイトとして成立させています。このサイト自体がポートフォリオの作品です。
                </p>
              </div>
            </ScrollReveal>
          </section>

          {/* 01 CONCEPT */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.04}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>SCREENSHOTS</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'イラスト・MVタブ', desc: 'ダークモノクローム・シアターモード対応' },
                  { label: '編み物タブ', desc: 'ウォームパステル・毛糸SVGデコ' },
                  { label: 'Devタブ — コミット缶', desc: 'GitHub連携エナジー缶タワー' },
                  { label: 'ケーススタディ詳細', desc: 'コードスニペット付き技術解説' },
                ].map((s, i) => (
                  <div key={i} className="rounded overflow-hidden" style={{ border: '1px solid rgba(110,231,160,0.1)' }}>
                    <div className="aspect-video flex items-center justify-center" style={{ background: 'rgba(110,231,160,0.03)' }}>
                      <div className="text-center px-4">
                        <div className="text-2xl mb-2" style={{ opacity: 0.3 }}>🖼️</div>
                        <p className="text-xs" style={{ color: '#3D5C4A' }}>スクリーンショットをここに配置</p>
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="text-xs tracking-wider" style={{ color: '#6EE7A0' }}>{s.label}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#3D5C4A' }}>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs mt-3" style={{ color: '#3D5C4A' }}>※ サイト公開後、実際のスクリーンショットに差し替えてください</p>
            </ScrollReveal>
          </section>

          {/* 01 CONCEPT */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.05}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>01</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>コンセプト</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: '#6B8F7B' }}>
                「コードもイラストも編み物も、すべて"つくること"への愛」をテーマに、
                異なるジャンルの創作活動を1つのサイトにまとめました。
                タブを切り替えるたびに世界観が変わる体験設計で、訪問者が各活動に没入できるようにしています。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { tab: 'イラスト・MV', theme: 'ダークモノクローム', desc: '黒背景 × 白アクセント × Georgia serif。墨の飛沫SVGやノイズテクスチャで「静寂の中のアート」を表現。', icon: '🎨', color: '#fff' },
                  { tab: '編み物', theme: 'ウォームパステル', desc: '生成り背景 × ピンクアクセント × Helvetica。毛糸玉SVGやスレッドパーティクルで「やさしい手仕事」を表現。', icon: '🧶', color: '#E8A0A0' },
                  { tab: 'Dev', theme: 'ターミナルグリーン', desc: '黒緑背景 × ネオングリーン × monospace。コードレインやグリッドグローで「開発者の夜」を表現。', icon: '💻', color: '#6EE7A0' },
                ].map((d, i) => (
                  <div key={i} className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{d.icon}</span>
                      <h3 className="text-xs tracking-wider" style={{ color: d.color }}>{d.tab}</h3>
                    </div>
                    <p className="text-xs tracking-wider mb-2" style={{ color: '#6EE7A0' }}>{d.theme}</p>
                    <p className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{d.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* 02 FEATURES */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.08}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>02</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>主な機能</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
            </ScrollReveal>

            {/* Feature: MV Showcase */}
            <ScrollReveal delay={0.1}>
              <div className="mb-6 p-5 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)', borderLeft: '3px solid #6EE7A0' }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontSize: '12px' }}>⭐</span>
                  <h3 className="text-sm tracking-wider" style={{ color: '#6EE7A0' }}>MV ショーケース & シアターモード</h3>
                </div>
                <div className="flex flex-col gap-1.5 mb-3">
                  {[
                    'フルスクリーンシアターモード — 動画を映画館のように没入視聴',
                    'MV詳細ページ — メイキング工程（コンセプト→絵コンテ→ラフ→仕上げ）を展示',
                    'オーディオビジュアライザー — SVGバーによるリアルタイム音楽演出',
                    'Coming Soon カード — 制作中MVの進捗をプログレスバーで表示',
                    'YouTube埋め込み対応 — youtubeIdを設定するだけで自動連携',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full" style={{ background: '#6EE7A0' }} />
                      <p className="text-xs leading-relaxed" style={{ color: '#C8D6CF' }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Feature: Commit Cans */}
            <ScrollReveal delay={0.12}>
              <div className="mb-6 p-5 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)', borderLeft: '3px solid #6EE7A0' }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontSize: '12px' }}>⭐</span>
                  <h3 className="text-sm tracking-wider" style={{ color: '#6EE7A0' }}>コミット可視化 — エナジー缶タワー</h3>
                </div>
                <p className="text-xs mb-3 leading-relaxed" style={{ color: '#C8D6CF' }}>
                  GitHubのコミット履歴をエナジードリンクの缶として積み上げるオリジナルのビジュアライゼーション。
                  「1コミット = 1本の燃料」というコンセプトで開発の熱量を可視化。
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  {[
                    { title: 'GitHub API連携', desc: 'リポジトリからコミットを自動取得、最大1000件対応' },
                    { title: '自動タイプ分類', desc: 'コミットメッセージからfeat/fix/refactor等を自動判別' },
                    { title: 'Monster風SVG缶', desc: '3D陰影・メタリックリム・爪マーク・結露ドロップレット' },
                    { title: 'ピラミッド積み上げ', desc: '落下アニメーション + レンガ状配置 + タイプ別フィルター' },
                  ].map((item, i) => (
                    <div key={i} className="p-3 rounded" style={{ background: 'rgba(0,0,0,0.2)' }}>
                      <p className="text-xs tracking-wider mb-1" style={{ color: '#6EE7A0' }}>{item.title}</p>
                      <p className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Feature: Tab System & Animations */}
            <ScrollReveal delay={0.14}>
              <div className="mb-6 p-5 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)', borderLeft: '3px solid rgba(110,231,160,0.5)' }}>
                <h3 className="text-sm tracking-wider mb-3" style={{ color: '#6EE7A0' }}>タブシステム & アニメーション</h3>
                <div className="flex flex-col gap-1.5 mb-3">
                  {[
                    'タブ切替時のフェードトランジション + テーマカラー700msイージング',
                    'ScrollReveal — Intersection Observerによるスクロール連動フェードイン',
                    'TiltCard — マウスホバーで3Dチルト + パララックス反射',
                    'CodeRain — Canvas APIによるマトリックス風コードレイン背景',
                    'MouseGlow — マウス追従のグロー効果（イラストタブ）',
                    'タブごとの背景エフェクト切替（墨SVG / 毛糸 / コードレイン）',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full" style={{ background: '#6EE7A0' }} />
                      <p className="text-xs leading-relaxed" style={{ color: '#C8D6CF' }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Feature grid: smaller features */}
            <ScrollReveal delay={0.16}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>イラスト・MVタブ</h3>
                  {['作品グリッド（MV/イラスト/アニメ）','カテゴリフィルター','サムネイルホバーエフェクト','Featured MV大型カード','SNSリンク（YouTube, X, Instagram）'].map((s, i) => (
                    <p key={i} className="text-xs mb-1.5" style={{ color: '#6B8F7B' }}>· {s}</p>
                  ))}
                </div>
                <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>編み物タブ</h3>
                  {['パステル配色の作品カード','毛糸玉・編み棒のSVGデコ','糸パーティクルアニメーション','柔らかいバブル背景エフェクト','minne / SNSリンク'].map((s, i) => (
                    <p key={i} className="text-xs mb-1.5" style={{ color: '#6B8F7B' }}>· {s}</p>
                  ))}
                </div>
                <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>Devタブ</h3>
                  {['モノスペース＋ターミナル美学','コミット缶タワー可視化','プロジェクトカード（GitHub連携）','ケーススタディ詳細ページ','グリッドグロー背景エフェクト'].map((s, i) => (
                    <p key={i} className="text-xs mb-1.5" style={{ color: '#6B8F7B' }}>· {s}</p>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </section>

          {/* 03 AI-DRIVEN DEVELOPMENT */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.18}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>03</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>AI協業開発プロセス</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: '#6B8F7B' }}>
                Claude AIとの対話型開発により、企画からデプロイまで約2週間で完成。
                人間がコンセプトとフィードバックを、AIがコード実装を担う協業スタイル。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {[
                  { phase: '1. 企画・設計', who: '👤 人間主導', items: ['3タブ構成のコンセプト策定', '各タブのビジュアルテーマ決定', '必要な機能のリストアップ', '参考サイト・デザインの共有'] },
                  { phase: '2. プロトタイプ', who: '🤖 AI主導', items: ['React + Tailwind CSSの基盤構築', '3テーマのカラーシステム実装', 'タブ切替トランジション', 'レスポンシブレイアウト'] },
                  { phase: '3. 機能実装', who: '🤝 協業', items: ['MV再生 → シアターモード', 'コミット缶可視化の着想と実装', 'SVGイラスト・アニメーション', 'ScrollReveal・TiltCard等のUI'] },
                  { phase: '4. 仕上げ', who: '👤 人間主導', items: ['コンテンツの差し替え・調整', 'デザインの微調整フィードバック', 'GitHub Pages へデプロイ', '実データ（作品・コミット）の投入'] },
                ].map((block, i) => (
                  <div key={i} className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs tracking-wider" style={{ color: '#6EE7A0' }}>{block.phase}</h3>
                      <span className="text-xs" style={{ color: '#3D5C4A' }}>{block.who}</span>
                    </div>
                    {block.items.map((item, j) => (
                      <p key={j} className="text-xs mb-1.5 leading-relaxed" style={{ color: '#6B8F7B' }}>· {item}</p>
                    ))}
                  </div>
                ))}
              </div>
              <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.12)' }}>
                <p className="text-xs tracking-wider mb-2" style={{ color: '#6EE7A0' }}>AI協業で得た知見</p>
                {[
                  'コンセプトとフィードバックに集中し、実装はAIに任せることで短期間で高品質なアウトプットが可能',
                  '「こういう雰囲気にしたい」という抽象的な指示も、参考例を添えれば高精度に反映される',
                  'イテレーティブな対話（実装→確認→修正指示→再実装）が最も効率的なワークフロー',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 mb-1.5">
                    <span className="mt-0.5 flex-shrink-0" style={{ color: '#6EE7A0', fontSize: '10px' }}>▸</span>
                    <p className="text-xs leading-relaxed" style={{ color: '#C8D6CF' }}>{item}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* 04 ARCHITECTURE */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.2}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>04</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>技術アーキテクチャ</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <div className="p-3 rounded overflow-x-auto mb-5" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(110,231,160,0.08)' }}>
                <pre className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{`portfolio/
├── MonochromePortfolio.jsx   # メインコンポーネント
├── components/
│   ├── SvgIllustrations.jsx  # 墨・毛糸のSVGデコレーション
│   ├── AudioVisualizer.jsx   # 音楽バーアニメーション
│   ├── TheaterMode.jsx       # フルスクリーン再生モード
│   ├── MVDetailPage.jsx      # MV詳細・メイキングページ
│   ├── BackgroundEffects.jsx # CodeRain, HeroBgVideo
│   ├── UIUtils.jsx           # ScrollReveal, TiltCard 等
│   ├── EnergyCan.jsx         # Monster風エナジー缶SVG
│   └── CommitGarden.jsx      # GitHub連携コミット可視化
├── data/
│   └── siteData.js           # 作品・プロジェクトデータ
└── styles/
    └── animations.css        # キーフレームアニメーション`}</pre>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: 'コンポーネント設計', points: ['タブ切替は状態管理で制御（useState）','テーマオブジェクトで3配色を一元管理','ScrollReveal / TiltCard は汎用UIとして分離','各タブの背景エフェクトは独立コンポーネント'] },
                  { title: 'パフォーマンス', points: ['Canvas APIのCodeRainはrequestAnimationFrame','Intersection Observerでスクロール検知を最適化','useRefでDOM直接操作（不要な再レンダリング回避）','コミットデータはuseStateで非同期ロード'] },
                  { title: 'SVGアニメーション', points: ['墨の飛沫 — strokeDasharray / strokeDashoffset','毛糸パーティクル — CSS translateY + rotate','エナジー缶 — SVGグラデーション + フィルターグロー','オーディオバー — ランダムheightのCSS transition'] },
                  { title: 'デプロイ・運用', points: ['Vite でビルド・HMR開発','GitHub Pages でホスティング','GitHub API でコミットデータ自動取得','画像はUnsplash CDN（実運用では差し替え）'] },
                ].map((block, i) => (
                  <div key={i} className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                    <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>{block.title}</h3>
                    {block.points.map((p, j) => (
                      <div key={j} className="flex items-start gap-2 mb-1">
                        <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full" style={{ background: '#3D5C4A' }} />
                        <p className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{p}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* 05 HIGHLIGHTS */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.22}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>05</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>こだわりポイント</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                {[
                  { value: '3', label: 'テーマ', sub: '世界観の切替' },
                  { value: '11', label: 'コンポーネント', sub: 'モジュラー構成' },
                  { value: '~2K', label: '行のコード', sub: 'メイン + 分割' },
                  { value: '2週間', label: '開発期間', sub: 'AI協業' },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded text-center" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.12)' }}>
                    <p className="text-xl sm:text-2xl font-light mb-1" style={{ color: '#6EE7A0', fontFamily: '"SF Mono","Fira Code",monospace' }}>{stat.value}</p>
                    <p className="text-xs tracking-wider mb-0.5" style={{ color: '#C8D6CF' }}>{stat.label}</p>
                    <p className="text-xs" style={{ color: '#3D5C4A' }}>{stat.sub}</p>
                  </div>
                ))}
              </div>
              {[
                { title: 'タブ = 世界観の切替', desc: '単なる色替えではなく、フォント・背景エフェクト・カード形状・アイコン・SNSリンク先まで全て切り替わる。各タブが独立したサイトのような没入感。' },
                { title: 'エナジー缶 = 開発の熱量', desc: 'GitHub草マップの代わりに、コミットをエナジードリンクの缶として積み上げる独自の表現。「開発 = 燃料を注ぎ込む」というメタファーをビジュアル化。' },
                { title: 'メイキング展示 = プロセスの見せ方', desc: 'MVは完成品だけでなく制作工程（コンセプト→絵コンテ→ラフ→仕上げ）を展示。クリエイターとしての思考プロセスを伝える。' },
              ].map((item, i) => (
                <div key={i} className="mb-3 p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <p className="text-xs tracking-wider mb-2" style={{ color: '#6EE7A0' }}>{item.title}</p>
                  <p className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{item.desc}</p>
                </div>
              ))}
            </ScrollReveal>
          </section>

          {/* 06 SKILLS */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.24}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>06</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>習得・活用スキル</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: 'React', items: ['useState / useEffect / useRef / useCallbackの活用','コンポーネント分割とprops設計','条件付きレンダリングによるタブ切替','非同期データフェッチ（GitHub API）'] },
                  { title: 'CSS / アニメーション', items: ['Tailwind CSSによるユーティリティ設計','SVGアニメーション（stroke, transform, filter）','Canvas APIによるCodeRain','Intersection Observer + CSS transitionの連携'] },
                  { title: 'AI協業', items: ['Claude AIとの対話型開発ワークフロー','プロンプトエンジニアリング','フィードバックループの最適化','AI出力のレビュー・修正スキル'] },
                  { title: 'デザイン', items: ['3テーマのカラーシステム設計','タイポグラフィの使い分け（serif / sans / mono）','SVGイラストレーションの設計','レスポンシブ・モバイルファースト'] },
                ].map((block, i) => (
                  <div key={i} className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                    <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>{block.title}</h3>
                    {block.items.map((item, j) => (
                      <p key={j} className="text-xs mb-1.5 leading-relaxed" style={{ color: '#6B8F7B' }}>· {item}</p>
                    ))}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* CONCLUSION */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.26}>
              <div className="p-5 rounded" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.15)' }}>
                <p className="text-xs tracking-widest mb-3" style={{ color: '#3D5C4A' }}>CONCLUSION</p>
                <p className="text-sm leading-loose" style={{ color: '#C8D6CF' }}>
                  このポートフォリオサイト自体が、<span style={{ color: '#6EE7A0' }}>React + AI協業</span>による開発作品です。
                  「つくることが好き」という原動力を、コード・イラスト・手編みの3軸で表現し、
                  タブを切り替えるたびに異なる世界観に没入できる体験を設計しました。
                  AI協業開発のプロセスそのものも、これからの開発スタイルとして提示しています。
                </p>
              </div>
            </ScrollReveal>
          </section>

          {/* ===== NEXT PROJECT + CTA ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-8 max-w-4xl mx-auto">
            <ScrollReveal delay={0.28}>
              <div className="h-px w-full mb-8" style={{ background: 'linear-gradient(to right, rgba(110,231,160,0.3), transparent)' }} />
              {/* Next project card */}
              <p className="text-xs tracking-widest mb-4" style={{ color: '#3D5C4A' }}>NEXT PROJECT</p>
              <button onClick={() => { const next = devProjects.find(p => p.id === 2); if (next) { setDetailProject(next); window.scrollTo({ top: 0, behavior: 'instant' }); }}}
                className="w-full text-left p-5 rounded transition-all duration-300 hover:translate-x-1 group" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm tracking-wider mb-1 group-hover:underline" style={{ color: '#6EE7A0' }}>Device Management System</h3>
                    <p className="text-xs" style={{ color: '#6B8F7B' }}>データ可視化・分析ダッシュボードUI開発</p>
                  </div>
                  <span className="text-lg transition-transform group-hover:translate-x-1" style={{ color: '#6EE7A0' }}>→</span>
                </div>
              </button>
              {/* CTA */}
              <div className="mt-8 p-5 rounded text-center" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.12)' }}>
                <p className="text-xs tracking-wider mb-4" style={{ color: '#C8D6CF' }}>プロジェクトに興味を持っていただけましたか？</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="mailto:your@email.com" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded text-xs tracking-wider transition-all duration-300 hover:scale-105" style={{ background: '#6EE7A0', color: '#0A0F0D' }}>Contact</a>
                  <a href="https://github.com/Furechi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded text-xs tracking-wider transition-all duration-300 hover:scale-105" style={{ border: '1px solid rgba(110,231,160,0.2)', color: '#6EE7A0' }}>
                    <GithubIcon size={14} style={{ color: '#6EE7A0' }} strokeWidth={1.5} /> GitHub
                  </a>
                </div>
              </div>
              {/* Back link */}
              <div className="mt-6">
                <button onClick={() => setDetailProject(null)} className="flex items-center gap-2 text-xs tracking-wider transition-all duration-300 hover:gap-3" style={{ color: '#6EE7A0' }}>← Projects に戻る</button>
              </div>
            </ScrollReveal>
          </section>
          </>)}

          {/* ===== IoT DEVICE MANAGEMENT CASE STUDY ===== */}
          {detailProject.id === 2 && (<>
          {/* ===== HEADER ===== */}
          <header className="px-4 sm:px-6 md:px-12 pt-14 pb-6 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-sm" style={{ background: '#6EE7A0' }} />
                <span className="text-xs tracking-widest" style={{ color: '#3D5C4A' }}>CASE STUDY</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.15)' }} />
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wider mb-4" style={{ color: '#6EE7A0' }}>
                Device Management System
              </h1>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: '#6B8F7B' }}>
                IoTデバイス統合管理システム — データ可視化機能の強化・分析ダッシュボードUI開発
              </p>
              {/* Meta info */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs tracking-widest mb-6" style={{ color: '#3D5C4A' }}>
                {[['期間','2025年〜現在'],['環境','GCP'],['役割','UI/データ可視化開発'],['規模','197 commits']].map(([k,v]) => (
                  <span key={k}><span style={{ color: '#3D5C4A' }}>{k}: </span><span style={{ color: '#6B8F7B' }}>{v}</span></span>
                ))}
              </div>
              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {['Plotly.js','JavaScript (ES6)','HTML/CSS','Bootstrap','Flask','MySQL','Bigtable','Python','GCP (Cloud Run Jobs)'].map(t =>
                  <span key={t} className="text-xs px-3 py-1.5 tracking-wider transition-all duration-300" style={{ color: '#6EE7A0', border: '1px solid rgba(110,231,160,0.15)', borderRadius: '2px' }}>{t}</span>
                )}
              </div>
              <div className="mt-8 h-px w-full" style={{ background: 'linear-gradient(to right, rgba(110,231,160,0.4), transparent)' }} />
            </ScrollReveal>
          </header>

          {/* ===== SUMMARY ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="p-5 sm:p-6 rounded" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.15)' }}>
                <p className="text-xs tracking-widest mb-4" style={{ color: '#3D5C4A' }}>SUMMARY</p>
                <p className="text-sm leading-loose" style={{ color: '#C8D6CF' }}>
                  3種類のIoTデバイスを統合管理するクラウドベースの管理システムにおいて、
                  <span style={{ color: '#6EE7A0' }}> データ可視化機能の強化と分析ダッシュボードUI開発</span>を中心に担当。
                  Plotly.jsによるインタラクティブなヒートマップ、デバイスタイプ別分析画面、地域フィルター機能などを実装し、
                  197コミットを通じて現場の運用効率化に貢献しました。
                </p>
              </div>
            </ScrollReveal>
          </section>

          {/* ===== 01 SYSTEM OVERVIEW ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.05}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>01</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>システム概要</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: '#6B8F7B' }}>
                3種類のIoTデバイスを統合管理するクラウドベースのシステム。既存システムに対して、データ可視化機能の強化・分析ダッシュボードUI開発を中心に担当。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Type-A', desc: '画面ON/OFF、歩数、スキャン回数を収集。', icon: '📱' },
                  { label: 'Type-B', desc: '利用中/待機中サイクル、移動距離、CPU温度を計測。', icon: '🛒' },
                  { label: 'Type-C', desc: '外部APIからステータスを取得し一元管理。', icon: '🖥' },
                ].map((d, i) => (
                  <div key={i} className="p-4 rounded transition-all duration-300 hover:translate-y-px" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                    <span className="text-xl mb-2 block">{d.icon}</span>
                    <h3 className="text-xs tracking-wider mb-2" style={{ color: '#6EE7A0' }}>{d.label}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{d.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* ===== LIVE PREVIEWS — Dashboard Demo ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.04}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>DEMO</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>実装プレビュー</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
            </ScrollReveal>

            {/* ── 1. ヒートマップ ── */}
            <ScrollReveal delay={0.06}>
              <div className="mb-6 rounded-lg overflow-hidden" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
                <div className="flex items-center justify-between px-4 py-2.5" style={{ background: '#03172c' }}>
                  <span style={{ fontSize: '12px', color: '#fff', fontWeight: 600, letterSpacing: '0.5px' }}>IoT端末管理システム</span>
                  <div className="flex gap-1">
                    <button onClick={() => setShowCode1(false)} className="px-2 py-0.5 rounded" style={{ fontSize: '9px', background: !showCode1 ? '#c7661a' : 'transparent', color: !showCode1 ? '#fff' : '#95a5a6', border: '1px solid ' + (!showCode1 ? '#c7661a' : '#2d6ba3') }}>Preview</button>
                    <button onClick={() => setShowCode1(true)} className="px-2 py-0.5 rounded" style={{ fontSize: '9px', background: showCode1 ? '#c7661a' : 'transparent', color: showCode1 ? '#fff' : '#95a5a6', border: '1px solid ' + (showCode1 ? '#c7661a' : '#2d6ba3') }}>Code</button>
                  </div>
                </div>
                {!showCode1 ? (
                  <div style={{ background: '#e8f2f9' }}>
                    <div className="p-3">
                      {/* glass-card */}
                      <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '30px', boxShadow: '0 6px 20px rgba(0,0,0,0.1)', border: '1px solid #dcd8d3', color: '#3e3e3e' }}>
                        <h2 className="text-center mb-3" style={{ color: '#272626', fontWeight: 600, fontSize: '20px' }}>端末稼働率ヒートマップ（稼働の偏り可視化）</h2>
                        {/* Nav */}
                        <div className="flex gap-2 justify-center mb-4 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>
                          {['📊 基本情報','🔥 稼働率ヒートマップ','📅 カレンダー分析','📈 スペクトラム分析'].map((n, i) => (
                            <span key={n} style={{ padding: '8px 16px', fontSize: '11px', background: i === 1 ? 'rgba(59,130,246,0.8)' : 'rgba(59,130,246,0.3)', color: '#fff', borderRadius: '6px', border: '1px solid ' + (i === 1 ? 'rgb(59,130,246)' : 'rgba(59,130,246,0.5)'), textDecoration: 'none' }}>{n}</span>
                          ))}
                        </div>
                        {/* Legend */}
                        <div className="mb-3 p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                          <p style={{ fontSize: '10px', fontWeight: 600, color: '#3e3e3e', margin: '0 0 6px' }}>凡例（動的閾値）</p>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span style={{ fontSize: '11px', fontWeight: 600, color: '#3e3e3e', minWidth: '80px' }}>オフライン（黒）</span>
                            <div style={{ width: 120, height: 24, background: 'linear-gradient(to right, #000000, #0000FF)', border: '2px solid rgba(255,255,255,0.3)', borderRadius: 4, boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
                            <span style={{ fontSize: '11px', fontWeight: 600, color: '#3e3e3e', minWidth: '80px' }}>稼働率0%（青）</span>
                            <div style={{ width: 120, height: 24, background: 'linear-gradient(to right, #0000FF, #FF0000)', border: '2px solid rgba(255,255,255,0.3)', borderRadius: 4, boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
                            <span style={{ fontSize: '11px', fontWeight: 600, color: '#3e3e3e', minWidth: '80px' }}>稼働率100%（赤）</span>
                          </div>
                        </div>
                        {/* Heatmap Grid — 40cols x 5rows, 27px cells */}
                        <div className="mb-4" style={{ overflowX: 'auto' }}>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 14px)', gridTemplateRows: 'repeat(5, 14px)', gap: '2px', border: '2px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: 0, width: 'fit-content' }}>
                            {[255,243,234,228,217,204,195,187,175,168,155,147,136,125,117,108,100,88,75,13,
                              252,238,230,221,208,200,191,183,172,165,153,140,132,125,112,105,97,85,72,40,
                              247,230,221,210,200,190,180,170,157,147,138,125,115,105,95,85,72,60,28,0,
                              221,204,190,175,162,150,138,125,112,100,88,75,62,50,38,25,13,0,0,0,
                              187,150,125,100,75,50,25,0,0,0,0,0,0,0,0,0,0,0,0,0
                            ].map((rv, idx) => {
                              const bv = 255 - rv;
                              const isBlack = rv === 0 && idx >= 17;
                              return <div key={idx} style={{ width: 14, height: 14, background: isBlack ? '#000' : `rgb(${rv},0,${bv})`, borderRadius: 2, border: isBlack ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(255,255,255,0.15)' }} />;
                            })}
                          </div>
                        </div>
                        {/* KPI Cards — dark gradient */}
                        <div className="mb-3">
                          <div className="flex items-center gap-5 mb-3" style={{ background: 'linear-gradient(135deg, rgba(30,30,30,0.8) 0%, rgba(20,20,20,0.9) 100%)', padding: '20px 30px', borderRadius: 12, border: '2px solid rgba(59,130,246,0.6)', boxShadow: '0 6px 24px rgba(59,130,246,0.3)' }}>
                            <span style={{ fontSize: '48px', lineHeight: 1 }}>⚖️</span>
                            <div>
                              <p style={{ margin: '0 0 8px', fontSize: '13px', color: '#93c5fd', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1.5px' }}>稼働偏り指数</p>
                              <p style={{ margin: '0 0 5px', fontSize: '48px', fontWeight: 'bold', color: '#60a5fa', lineHeight: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>68%</p>
                              <p style={{ margin: 0, fontSize: '11px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.4 }}>上位20%端末が全体稼働の何%を占めているか</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            {[
                              { icon: '⛔', label: '不稼働端末率', value: '12%', border: 'rgba(243,156,18,0.5)' },
                              { icon: '📉', label: '低稼働端末率', value: '23%', border: 'rgba(234,179,8,0.5)' },
                              { icon: '⭐', label: '高稼働端末率', value: '45%', border: 'rgba(34,197,94,0.5)' },
                            ].map(kpi => (
                              <div key={kpi.label} className="flex items-center gap-3" style={{ background: 'linear-gradient(135deg, rgba(30,30,30,0.8) 0%, rgba(20,20,20,0.9) 100%)', padding: '15px 20px', borderRadius: 12, border: `2px solid ${kpi.border}`, boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
                                <span style={{ fontSize: '36px', lineHeight: 1 }}>{kpi.icon}</span>
                                <div>
                                  <p style={{ margin: '0 0 4px', fontSize: '11px', color: 'rgba(255,255,255,0.9)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>{kpi.label}</p>
                                  <p style={{ margin: 0, fontSize: '36px', fontWeight: 'bold', color: '#fff', lineHeight: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>{kpi.value}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 overflow-x-auto" style={{ background: '#0d2f4d' }}>
                    <pre className="text-xs leading-relaxed" style={{ color: '#48c9b0', fontFamily: 'Consolas, monospace' }}>{`// 色計算: 青(0,0,255) → 赤(255,0,0) への線形補間
function getColorFromRate(rate, isAlwaysOffline, maxRate) {
    if (isAlwaysOffline) return '#000000';
    if (rate === 0) return '#0000FF';
    const normalized = Math.min(rate / maxRate, 1.0);
    const r = Math.round(255 * normalized);
    const b = 255 - r;
    return 'rgb(' + r + ', 0, ' + b + ')';
}

// グリッド: 40列×5行、右上から下へ縦配置
const GRID = { ROWS: 5, COLS: 40 };
function calculateGridPosition(deviceIndex) {
    const logicalCol = Math.floor(deviceIndex / GRID.ROWS);
    const logicalRow = deviceIndex % GRID.ROWS;
    return logicalRow * GRID.COLS + (GRID.COLS - 1 - logicalCol);
}`}</pre>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* ── 2. スペクトラム分析 ── */}
            <ScrollReveal delay={0.08}>
              <div className="mb-6 rounded-lg overflow-hidden" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
                <div className="flex items-center justify-between px-4 py-2.5" style={{ background: '#03172c' }}>
                  <span style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>IoT端末管理システム</span>
                  <div className="flex gap-1">
                    <button onClick={() => setShowCode2(false)} className="px-2 py-0.5 rounded" style={{ fontSize: '9px', background: !showCode2 ? '#c7661a' : 'transparent', color: !showCode2 ? '#fff' : '#95a5a6', border: '1px solid ' + (!showCode2 ? '#c7661a' : '#2d6ba3') }}>Preview</button>
                    <button onClick={() => setShowCode2(true)} className="px-2 py-0.5 rounded" style={{ fontSize: '9px', background: showCode2 ? '#c7661a' : 'transparent', color: showCode2 ? '#fff' : '#95a5a6', border: '1px solid ' + (showCode2 ? '#c7661a' : '#2d6ba3') }}>Code</button>
                  </div>
                </div>
                {!showCode2 ? (
                  <div style={{ background: '#e8f2f9' }}>
                    <div className="p-3">
                      <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '30px', boxShadow: '0 6px 20px rgba(0,0,0,0.1)', border: '1px solid #dcd8d3', color: '#3e3e3e' }}>
                        <h2 className="text-center mb-3" style={{ color: '#272626', fontWeight: 600, fontSize: '20px' }}>スペクトラム分析</h2>
                        <div className="flex gap-2 justify-center mb-4 p-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>
                          {['📊 基本情報','🔥 稼働率ヒートマップ','📅 カレンダー分析','📈 スペクトラム分析'].map((n, i) => (
                            <span key={n} className="px-2.5 py-1 rounded-md" style={{ fontSize: '11px', background: i === 3 ? 'rgba(59,130,246,0.8)' : 'rgba(59,130,246,0.3)', color: '#fff', border: '1px solid ' + (i === 3 ? 'rgb(59,130,246)' : 'rgba(59,130,246,0.5)') }}>{n}</span>
                          ))}
                        </div>
                        <div className="flex gap-1 mb-3">
                          {[{k:'weekday',l:'曜日別稼働パターン'},{k:'hist',l:'稼働率ヒストグラム'}].map(t => (
                            <button key={t.k} onClick={() => setActiveChart(t.k)} className="px-3 py-1.5 rounded-md" style={{ fontSize: '9px', background: activeChart === t.k ? 'rgba(59,130,246,0.8)' : 'rgba(59,130,246,0.3)', color: '#fff', border: '1px solid ' + (activeChart === t.k ? 'rgb(59,130,246)' : 'rgba(59,130,246,0.5)') }}>{t.l}</button>
                          ))}
                        </div>
                        <div className="rounded-lg p-3" style={{ background: '#fff', border: '1px solid #dcd8d3', height: '200px' }}>
                          {activeChart === 'weekday' && (
                            <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                              <span style={{ fontSize: '9px', color: '#5a6c7d', marginBottom: '4px' }}>平均稼働率 (%)</span>
                              <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '10px', padding: '0 12px' }}>
                                {['月','火','水','木','金','土','日'].map((d, i) => {
                                  const r = [82,78,85,80,75,40,35][i];
                                  return (
                                    <div key={d} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                                      <span style={{ fontSize: '8px', color: '#3e3e3e' }}>{r}%</span>
                                      <div style={{ width: '80%', height: `${r * 1.5}px`, background: 'rgba(16,185,129,0.6)', border: '1px solid #10b981', borderRadius: '2px 2px 0 0', transition: 'height 0.5s' }} />
                                      <span style={{ fontSize: '9px', color: '#5a6c7d' }}>{d}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                          {activeChart === 'hist' && (
                            <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                              <span style={{ fontSize: '9px', color: '#5a6c7d', marginBottom: '4px' }}>台数</span>
                              <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '3px', padding: '0 4px' }}>
                                {[2,5,8,15,25,30,20,12,6,3].map((v, i) => (
                                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                                    <span style={{ fontSize: '7px', color: '#5a6c7d' }}>{v}</span>
                                    <div style={{ width: '85%', height: `${v * 4}px`, background: 'rgba(59,130,246,0.6)', border: '1px solid #3b82f6', borderRadius: '2px 2px 0 0', transition: 'height 0.4s' }} />
                                    <span style={{ fontSize: '6px', color: '#95a5a6' }}>{i*10}-{i*10+9}%</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 overflow-x-auto" style={{ background: '#0d2f4d' }}>
                    <pre className="text-xs leading-relaxed" style={{ color: '#48c9b0', fontFamily: 'Consolas, monospace' }}>{`// 曜日別稼働パターン — Chart.js
weekdayChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: labels,
        datasets: [{
            label: '平均稼働率 (%)',
            data: values,
            backgroundColor: 'rgba(16, 185, 129, 0.6)',
            borderColor: '#10b981',
            borderWidth: 1
        }]
    }
});

// 稼働率ヒストグラム
operatingRateHistogram = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['0-10%','10-20%',...,'90-100%'],
        datasets: [{
            data: binCounts,
            backgroundColor: 'rgba(59, 130, 246, 0.6)',
            borderColor: '#3b82f6', borderWidth: 1
        }]
    }
});`}</pre>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* ── 3. デバイスタイプ別 ── */}
            <ScrollReveal delay={0.10}>
              <div className="mb-6 rounded-lg overflow-hidden" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
                <div className="flex items-center justify-between px-4 py-2.5" style={{ background: '#03172c' }}>
                  <span style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>IoT端末管理システム</span>
                  <div className="flex gap-1">
                    <button onClick={() => setShowCode3(false)} className="px-2 py-0.5 rounded" style={{ fontSize: '9px', background: !showCode3 ? '#c7661a' : 'transparent', color: !showCode3 ? '#fff' : '#95a5a6', border: '1px solid ' + (!showCode3 ? '#c7661a' : '#2d6ba3') }}>Preview</button>
                    <button onClick={() => setShowCode3(true)} className="px-2 py-0.5 rounded" style={{ fontSize: '9px', background: showCode3 ? '#c7661a' : 'transparent', color: showCode3 ? '#fff' : '#95a5a6', border: '1px solid ' + (showCode3 ? '#c7661a' : '#2d6ba3') }}>Code</button>
                  </div>
                </div>
                {!showCode3 ? (
                  <div style={{ background: '#e8f2f9' }}>
                    <div className="p-3">
                      <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '30px', boxShadow: '0 6px 20px rgba(0,0,0,0.1)', border: '1px solid #dcd8d3', color: '#3e3e3e' }}>
                        <h2 className="text-center mb-3" style={{ color: '#272626', fontWeight: 600, fontSize: '20px' }}>デバイスタイプ別分析</h2>
                        <div className="flex gap-2 justify-center mb-4">
                          {[{k:'A',e:'📱',l:'',c:'#e89a5f'},{k:'B',e:'🛒',l:'',c:'#9b59b6'},{k:'C',e:'🖥',l:'',c:'#5a7a9e'}].map(t => (
                            <button key={t.k} onClick={() => setActiveType(t.k)} className="px-3 py-1.5 rounded-md" style={{ fontSize: '10px', background: activeType === t.k ? t.c : 'rgba(217,223,220,0.49)', color: activeType === t.k ? '#fff' : '#5a6c7d', fontWeight: activeType === t.k ? 600 : 400, border: `1px solid ${activeType === t.k ? t.c : '#dee2e6'}` }}>{t.e} {t.l}</button>
                          ))}
                        </div>
                        <div className="rounded-lg p-3" style={{ background: '#fff', border: '1px solid #dcd8d3' }}>
                          {activeType === 'B' && (
                            <div>
                              <p style={{ fontSize: '10px', fontWeight: 600, color: '#272626', margin: '0 0 8px' }}>🛒 利用中 / 未利用サイクル</p>
                              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px', padding: '0 8px' }}>
                                {['1','2','3','4','5','6','7','8','9','10'].map((d, i) => {
                                  const act = [65,58,72,60,68,30,25,70,62,55][i];
                                  const idle = [35,42,28,40,32,70,75,30,38,45][i];
                                  return (
                                    <div key={d} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                      <div style={{ width: '80%', display: 'flex', flexDirection: 'column' }}>
                                        <div style={{ height: `${idle * 0.8}px`, background: 'rgba(243,156,18,0.6)', border: '1px solid #f39c12', borderRadius: '2px 2px 0 0' }} />
                                        <div style={{ height: `${act * 0.8}px`, background: 'rgba(34,197,94,0.6)', border: '1px solid #22c55e', borderWidth: '0 1px 1px' }} />
                                      </div>
                                      <span style={{ fontSize: '7px', color: '#95a5a6', marginTop: '3px' }}>3/{d}</span>
                                    </div>
                                  );
                                })}
                              </div>
                              <div className="flex gap-4 mt-2 pt-2 justify-center" style={{ borderTop: '1px solid #e9ecef' }}>
                                <span style={{ fontSize: '9px', color: '#3e3e3e' }}><span style={{ color: 'rgba(34,197,94,0.8)' }}>■</span> 利用中</span>
                                <span style={{ fontSize: '9px', color: '#3e3e3e' }}><span style={{ color: 'rgba(243,156,18,0.8)' }}>■</span> 未利用</span>
                              </div>
                            </div>
                          )}
                          {activeType === 'A' && (
                            <div>
                              <p style={{ fontSize: '10px', fontWeight: 600, color: '#272626', margin: '0 0 8px' }}>📱 画面ON/OFF ・ 歩数カウント</p>
                              <div className="grid grid-cols-2 gap-3">
                                <div className="p-2 rounded" style={{ background: '#f8f9fa', border: '1px solid #e9ecef' }}>
                                  <span style={{ fontSize: '8px', color: '#5a6c7d', fontWeight: 500 }}>画面ON時間（分/日）</span>
                                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '65px', paddingTop: '6px' }}>
                                    {[420,380,450,400,430,200,180,440,390,410].map((v, i) => (
                                      <div key={i} style={{ flex: 1, height: `${v / 7}px`, background: 'rgba(59,130,246,0.6)', border: '1px solid #3b82f6', borderRadius: '1px 1px 0 0' }} />
                                    ))}
                                  </div>
                                </div>
                                <div className="p-2 rounded" style={{ background: '#f8f9fa', border: '1px solid #e9ecef' }}>
                                  <span style={{ fontSize: '8px', color: '#5a6c7d', fontWeight: 500 }}>歩数カウント（歩/日）</span>
                                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '65px', paddingTop: '6px' }}>
                                    {[8200,7500,9100,7800,8500,3200,2800,8800,7600,8100].map((v, i) => (
                                      <div key={i} style={{ flex: 1, height: `${v / 140}px`, background: 'rgba(16,185,129,0.6)', border: '1px solid #10b981', borderRadius: '1px 1px 0 0' }} />
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                          {activeType === 'C' && (
                            <div>
                              <p style={{ fontSize: '10px', fontWeight: 600, color: '#272626', margin: '0 0 8px' }}>🖥 ステータス</p>
                              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9px' }}>
                                <thead><tr style={{ background: '#f8f9fa' }}>
                                  {['デバイスID','ステータス','最終更新','アップタイム'].map(h => <th key={h} style={{ padding: '5px 8px', color: '#272626', borderBottom: '2px solid #dee2e6', textAlign: 'left', fontWeight: 600 }}>{h}</th>)}
                                </tr></thead>
                                <tbody>
                                  {[{id:'SGN-001',s:'正常稼働',t:'14:32',u:'99.2%'},{id:'SGN-002',s:'正常稼働',t:'14:30',u:'98.8%'},{id:'SGN-003',s:'要確認',t:'12:15',u:'67.4%'},{id:'SGN-004',s:'オフライン',t:'09:00',u:'—'}].map((r, i) => (
                                    <tr key={r.id} style={{ borderBottom: '1px solid #e9ecef' }}>
                                      <td style={{ padding: '5px 8px', color: '#272626', fontFamily: 'monospace' }}>{r.id}</td>
                                      <td style={{ padding: '5px 8px', color: r.s === '正常稼働' ? '#6fa87a' : r.s === '要確認' ? '#c89850' : '#c87a7a', fontWeight: 500 }}>{r.s}</td>
                                      <td style={{ padding: '5px 8px', color: '#5a6c7d' }}>{r.t}</td>
                                      <td style={{ padding: '5px 8px', color: '#5a6c7d' }}>{r.u}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 overflow-x-auto" style={{ background: '#0d2f4d' }}>
                    <pre className="text-xs leading-relaxed" style={{ color: '#48c9b0', fontFamily: 'Consolas, monospace' }}>{`// : 積み上げ棒グラフ (Chart.js)
const traceActive = {
    label: '利用中', data: activeTimes,
    backgroundColor: 'rgba(34, 197, 94, 0.6)',
    borderColor: '#22c55e', borderWidth: 1
};
const traceIdle = {
    label: '未利用', data: idleTimes,
    backgroundColor: 'rgba(243, 156, 18, 0.6)',
    borderColor: '#f39c12', borderWidth: 1
};
// stacked: true で積み上げ表示`}</pre>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* ── 4. 地域フィルター ── */}
            <ScrollReveal delay={0.12}>
              <div className="mb-6 rounded-lg overflow-hidden" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
                <div className="flex items-center justify-between px-4 py-2.5" style={{ background: '#03172c' }}>
                  <span style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>IoT端末管理システム — 店舗稼働状況</span>
                  <div className="flex gap-1">
                    <button onClick={() => setShowCode4(false)} className="px-2 py-0.5 rounded" style={{ fontSize: '9px', background: !showCode4 ? '#c7661a' : 'transparent', color: !showCode4 ? '#fff' : '#95a5a6', border: '1px solid ' + (!showCode4 ? '#c7661a' : '#2d6ba3') }}>Preview</button>
                    <button onClick={() => setShowCode4(true)} className="px-2 py-0.5 rounded" style={{ fontSize: '9px', background: showCode4 ? '#c7661a' : 'transparent', color: showCode4 ? '#fff' : '#95a5a6', border: '1px solid ' + (showCode4 ? '#c7661a' : '#2d6ba3') }}>Code</button>
                  </div>
                </div>
                {!showCode4 ? (() => {
                  const demoRegionMap = { '北海道': ['北海道'], '東北': ['青森県','岩手県','宮城県','秋田県','山形県','福島県'], '関東': ['東京都','神奈川県','埼玉県','千葉県','茨城県','栃木県','群馬県'], '中部': ['愛知県','新潟県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','富山県'], '近畿': ['大阪府','京都府','兵庫県','奈良県','滋賀県','和歌山県','三重県'], '中国': ['広島県','岡山県','鳥取県','島根県','山口県'], '四国': ['香川県','愛媛県','徳島県','高知県'], '九州': ['福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'] };
                  const demoResults = { '東京都': [{name:'東京本社店',n:128,r:92,s:'green'},{name:'新宿支店',n:64,r:87,s:'green'},{name:'渋谷店',n:32,r:45,s:'red'}], '神奈川県': [{name:'横浜支店',n:48,r:88,s:'green'},{name:'川崎店',n:24,r:79,s:'orange'}] };
                  const results = demoResults[selPref] || [{name:'（デモ店舗）',n:16,r:75,s:'orange'}];
                  return (
                    <div style={{ background: '#e8f2f9' }}>
                      <div className="p-3">
                        <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '16px', padding: '30px', boxShadow: '0 6px 20px rgba(0,0,0,0.1)', border: '1px solid #dcd8d3', color: '#3e3e3e' }}>
                          <h2 className="text-center mb-4" style={{ color: '#272626', fontWeight: 600, fontSize: '20px' }}>店舗稼働状況</h2>
                          {/* Region filter */}
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <span style={{ fontSize: '10px', color: '#272626', fontWeight: 600 }}>地方:</span>
                            {Object.keys(demoRegionMap).map(r => (
                              <button key={r} onClick={() => { setSelRegion(r); setSelPref(demoRegionMap[r][0]); }} className="px-2 py-0.5 rounded-md" style={{ fontSize: '9px', background: selRegion === r ? '#03172c' : 'rgba(59,130,246,0.3)', color: '#fff', border: `1px solid ${selRegion === r ? '#03172c' : 'rgba(59,130,246,0.5)'}` }}>{r}</button>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 mb-4 flex-wrap">
                            <span style={{ fontSize: '10px', color: '#272626', fontWeight: 600 }}>県:</span>
                            {(demoRegionMap[selRegion] || []).map(p => (
                              <button key={p} onClick={() => setSelPref(p)} className="px-2 py-0.5 rounded-md" style={{ fontSize: '9px', background: selPref === p ? '#c7661a' : 'rgba(59,130,246,0.3)', color: '#fff', border: `1px solid ${selPref === p ? '#c7661a' : 'rgba(59,130,246,0.5)'}` }}>{p}</button>
                            ))}
                          </div>
                          {/* Store cards */}
                          <div className="grid gap-2">
                            {results.map((r, i) => (
                              <div key={i} style={{ borderRadius: 12, boxShadow: '0 2px 6px rgba(199,102,26,0.05)', padding: 20, background: '#ffffff', border: '1px solid #e0dedb', transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'pointer' }}>
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h3 style={{ margin: '0 0 10px', fontSize: '16px', color: '#03172c', fontWeight: 600 }}>🏪 {r.name}</h3>
                                    <p style={{ margin: 0, fontSize: '12px', color: '#5a5a5a' }}>{r.n}台</p>
                                  </div>
                                  <div className="text-right">
                                    <p style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: r.r >= 90 ? '#6fa87a' : r.r >= 70 ? '#c89850' : '#c87a7a' }}>{r.r}%</p>
                                    <div className="flex items-center gap-1 justify-end">
                                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: r.s === 'green' ? '#6fa87a' : r.s === 'orange' ? '#c89850' : '#c87a7a', display: 'inline-block' }} />
                                      <span style={{ fontSize: '9px', color: '#5a6c7d' }}>{r.s === 'green' ? '正常' : r.s === 'orange' ? '注意' : '要対応'}</span>
                                    </div>
                                  </div>
                                </div>
                                {/* Progress bar */}
                                <div style={{ marginTop: '6px', height: '4px', borderRadius: 2, background: '#e9ecef' }}>
                                  <div style={{ width: `${r.r}%`, height: '100%', borderRadius: 2, background: r.r >= 90 ? '#6fa87a' : r.r >= 70 ? '#c89850' : '#c87a7a', transition: 'width 0.4s' }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })() : (
                  <div className="p-4 overflow-x-auto" style={{ background: '#0d2f4d' }}>
                    <pre className="text-xs leading-relaxed" style={{ color: '#48c9b0', fontFamily: 'Consolas, monospace' }}>{`// 地方→都道府県の連動フィルター
const regionMap = {
  "北海道": ["北海道"],
  "関東": ["東京都","神奈川県","埼玉県",...],
  // ...全8地方ブロック
};
document.getElementById('region-select')
  .addEventListener('change', function() {
    const prefs = regionMap[this.value] || [];
    const select = document.getElementById('pref-select');
    select.innerHTML = '<option value="">選択</option>';
    prefs.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p; opt.textContent = p;
      select.appendChild(opt);
    });
  });

// 地図の色分け: 緑(90%+), オレンジ(70-89%), 赤(<70%)
// ベージュ: 端末なし, グレー: 店舗なし`}</pre>
                  </div>
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.14}>
              <p className="text-xs mb-6" style={{ color: '#3D5C4A' }}>※ 上記は実装UIの再現デモです。実プロジェクトではPlotly.js / Chart.jsで描画。データは匿名化済み。</p>
            </ScrollReveal>
          </section>

          {/* ===== 02 KEY FEATURES ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.08}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>02</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>主な実装内容</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
            </ScrollReveal>

            {/* Feature 1: Heatmap */}
            <ScrollReveal delay={0.1}>
              <div className="mb-6 p-5 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)', borderLeft: '3px solid #6EE7A0' }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontSize: '12px' }}>⭐</span>
                  <h3 className="text-sm tracking-wider" style={{ color: '#6EE7A0' }}>ヒートマップによるデバイス稼働可視化</h3>
                </div>
                <p className="text-xs mb-3" style={{ color: '#3D5C4A' }}>課題: 数百台のデバイス稼働状況を一目で把握できるUIがなかった</p>
                <div className="flex flex-col gap-1.5 mb-4">
                  {[
                    'Plotly.jsによるインタラクティブヒートマップ実装',
                    '動的スケール: データ範囲に応じたカラースケール（白→黄→赤）の自動調整',
                    'データ未取得 → 白枠 / アプリ未導入 → 白枠で最下部に配置 / 正常稼働 → カラーグラデーション',
                    '稼働率順・端末名順のソート切替機能',
                    'CSS/JavaScript外部化によるメンテナンス性向上',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full" style={{ background: '#6EE7A0' }} />
                      <p className="text-xs leading-relaxed" style={{ color: '#C8D6CF' }}>{item}</p>
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded overflow-x-auto" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(110,231,160,0.08)' }}>
                  <pre className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{`// ヒートマップの動的スケール実装
const maxValue = Math.max(...allValues) || 100;
const colorscale = [
  [0, 'white'], [0.5, 'yellow'], [1.0, 'red']
];
const heatmapData = [{
  z: dataMatrix, x: dates, y: deviceNames,
  type: 'heatmap', colorscale, zmin: 0, zmax: maxValue
}];
Plotly.newPlot('heatmap', heatmapData, layout);`}</pre>
                </div>
                <p className="text-xs mt-3" style={{ color: '#3D5C4A' }}>→ 数百台のデバイス稼働状況を1画面で直感的に把握可能に</p>
              </div>
            </ScrollReveal>

            {/* Feature 2: Spectrum + Network */}
            <ScrollReveal delay={0.12}>
              <div className="mb-6 p-5 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)', borderLeft: '3px solid #6EE7A0' }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontSize: '12px' }}>⭐</span>
                  <h3 className="text-sm tracking-wider" style={{ color: '#6EE7A0' }}>スペクトラム分析・ネットワーク分析</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {[
                    { title: '曜日別稼働パターン', desc: '7日間の稼働トレンドを棒グラフで可視化し、運用改善を支援' },
                    { title: '稼働率ヒストグラム', desc: '分布を視覚表示し、稼働状況のばらつきを分析' },
                    { title: 'WiFi周波数グラフ', desc: '2.4GHz/5GHzの切替を時系列で可視化' },
                    { title: '通信品質モニタリング', desc: 'デバイス通信状態を折れ線グラフで常時監視' },
                  ].map((item, i) => (
                    <div key={i} className="p-3 rounded" style={{ background: 'rgba(0,0,0,0.2)' }}>
                      <p className="text-xs tracking-wider mb-1" style={{ color: '#6EE7A0' }}>{item.title}</p>
                      <p className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded overflow-x-auto" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(110,231,160,0.08)' }}>
                  <pre className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{`// 曜日別稼働パターン
const trace = {
  x: ['月','火','水','木','金','土','日'],
  y: operatingRates,
  type: 'bar',
  marker: { color: 'rgba(55, 128, 191, 0.7)' }
};
Plotly.newPlot('weekday-pattern', [trace], layout);

// WiFi周波数時系列グラフ
const wifiTrace = {
  x: timestamps, y: frequencies,
  mode: 'lines+markers', name: 'WiFi周波数',
  line: { color: 'rgb(75, 192, 192)' }
};`}</pre>
                </div>
                <p className="text-xs mt-3" style={{ color: '#3D5C4A' }}>→ 曜日ごとの稼働傾向を可視化し運用改善を支援 / 通信不良の早期検知が可能に</p>
              </div>
            </ScrollReveal>

            {/* Feature 3: Device-type Dashboards */}
            <ScrollReveal delay={0.14}>
              <div className="mb-6 p-5 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)', borderLeft: '3px solid #6EE7A0' }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontSize: '12px' }}>⭐</span>
                  <h3 className="text-sm tracking-wider" style={{ color: '#6EE7A0' }}>デバイスタイプ別分析ダッシュボード</h3>
                </div>
                <p className="text-xs mb-4 leading-relaxed" style={{ color: '#C8D6CF' }}>
                  各デバイスタイプに最適化された専用UIを設計・実装。Plotly.jsによるインタラクティブグラフで直感的な分析を実現。
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded" style={{ background: 'rgba(0,0,0,0.2)' }}>
                    <p className="text-xs tracking-wider mb-2" style={{ color: '#6EE7A0' }}>📱 Type-A（モバイル型）</p>
                    {['画面ON/OFF状態の時系列グラフ','歩数カウントの推移','スキャン回数の可視化'].map((s,i) => (
                      <p key={i} className="text-xs mb-1" style={{ color: '#6B8F7B' }}>· {s}</p>
                    ))}
                  </div>
                  <div className="p-3 rounded" style={{ background: 'rgba(0,0,0,0.2)' }}>
                    <p className="text-xs tracking-wider mb-2" style={{ color: '#6EE7A0' }}>🛒 Type-B</p>
                    {['利用中/待機中の積み上げ棒グラフ','移動距離の時系列グラフ','CPU温度の推移グラフ'].map((s,i) => (
                      <p key={i} className="text-xs mb-1" style={{ color: '#6B8F7B' }}>· {s}</p>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded overflow-x-auto" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(110,231,160,0.08)' }}>
                  <pre className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{`// : 稼働サイクルの積み上げ棒グラフ
const traceActive = {
  x: dates, y: activeTimes, name: '利用中',
  type: 'bar', marker: { color: 'green' }
};
const traceIdle = {
  x: dates, y: idleTimes, name: '待機中',
  type: 'bar', marker: { color: 'orange' }
};
Plotly.newPlot('cycle', [traceActive, traceIdle],
  { barmode: 'stack' });`}</pre>
                </div>
                <p className="text-xs mt-3" style={{ color: '#3D5C4A' }}>→ デバイスタイプごとに最適化されたUIで現場オペレーションを支援</p>
              </div>
            </ScrollReveal>

            {/* Feature 4: Regional Filter */}
            <ScrollReveal delay={0.16}>
              <div className="mb-6 p-5 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)', borderLeft: '3px solid rgba(110,231,160,0.5)' }}>
                <h3 className="text-sm tracking-wider mb-3" style={{ color: '#6EE7A0' }}>地域・拠点フィルター機能</h3>
                <div className="flex flex-col gap-1.5 mb-4">
                  {[
                    '8地方ブロック（北海道〜九州）による一次絞り込み',
                    '47都道府県の二次フィルター',
                    '地方選択時に都道府県リストを動的に連動絞り込み',
                    'JavaScriptイベントリスナーによるリアルタイムUI更新',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full" style={{ background: '#6EE7A0' }} />
                      <p className="text-xs leading-relaxed" style={{ color: '#C8D6CF' }}>{item}</p>
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded overflow-x-auto" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(110,231,160,0.08)' }}>
                  <pre className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{`// 地方→都道府県の連動フィルター
const regionMap = {
  "北海道": ["北海道"],
  "東北": ["青森県","岩手県","宮城県","秋田県","山形県","福島県"],
  "関東": ["東京都","神奈川県","埼玉県","千葉県", ...],
  // ...
};
document.getElementById('region-select')
  .addEventListener('change', function() {
    const prefs = regionMap[this.value] || [];
    const select = document.getElementById('pref-select');
    select.innerHTML = '<option value="">選択</option>';
    prefs.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p; opt.textContent = p;
      select.appendChild(opt);
    });
  });`}</pre>
                </div>
                <p className="text-xs mt-3" style={{ color: '#3D5C4A' }}>→ 全国数百拠点のデータ検索時間を約70%削減</p>
              </div>
            </ScrollReveal>

            {/* Feature 5: UI/UX + Feature 6: Backend + Feature 7: Bugfix */}
            <ScrollReveal delay={0.18}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>UI/UX改善</h3>
                  {['拠点別稼働率のカラーコーディング','テーブルビュー表示統一','フィルタUI改善・ナビ強化','地図表示の色分けロジック改善','稼働率に応じた背景色自動設定'].map((s, i) => (
                    <p key={i} className="text-xs mb-1.5 leading-relaxed" style={{ color: '#6B8F7B' }}>· {s}</p>
                  ))}
                  <div className="mt-3 p-2 rounded overflow-x-auto" style={{ background: 'rgba(0,0,0,0.3)' }}>
                    <pre className="text-xs" style={{ color: '#3D5C4A' }}>{`function getColor(rate) {
  if (rate >= 80) return 'rgba(0,255,0,0.3)';
  if (rate >= 50) return 'rgba(255,255,0,0.3)';
  return 'rgba(255,0,0,0.3)';
}`}</pre>
                  </div>
                </div>
                <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>バックエンド処理</h3>
                  {['GPS座標による拠点外検出（geopyライブラリ）','バッテリーゼロ検出・UIアラート表示','拠点別稼働統計バッチジョブ','外部APIからステータス取得','検出結果のダッシュボード連携'].map((s, i) => (
                    <p key={i} className="text-xs mb-1.5 leading-relaxed" style={{ color: '#6B8F7B' }}>· {s}</p>
                  ))}
                </div>
                <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>バグ修正</h3>
                  {['稼働率100%超過バグ修正','→ min(rate, 100.0) ガード追加','デバイスタイプ比較の.lower()統一','→ UI表示の一貫性確保','CSVダウンロードのCSRF除外修正'].map((s, i) => (
                    <p key={i} className="text-xs mb-1.5 leading-relaxed" style={{ color: s.startsWith('→') ? '#3D5C4A' : '#6B8F7B' }}>{s}</p>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </section>

          {/* ===== 03 TECHNICAL HIGHLIGHTS ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.2}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>03</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>技術的な工夫</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: 'インタラクティブ可視化 ⭐', points: ['動的スケールでデータ範囲に応じた視認性向上','ホバーツールチップで詳細情報を即座に表示','ズーム・パンで自由なグラフ操作','レスポンシブ対応で端末サイズに自動適合'] },
                  { title: '動的UI制御', points: ['連動フィルターのUXを損なわないスムーズな操作','イベントリスナーによるリアルタイムUI更新','DOM操作の最適化でパフォーマンス向上','非同期処理による快適なユーザー体験'] },
                  { title: '大量データの効率描画', points: ['数百台×数十日のデータを1画面に描画','データ前処理による描画パフォーマンス最適化','ブラウザレンダリング負荷の軽減','遅延読み込みによる初期表示速度改善'] },
                  { title: '視覚的なデータ区別', points: ['データなし/未導入/正常稼働を色と配置で区別','直感的に理解できるカラーコーディング','アクセシビリティを考慮した配色選択','一貫性のあるデザインシステム'] },
                ].map((block, i) => (
                  <div key={i} className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                    <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>{block.title}</h3>
                    {block.points.map((p, j) => (
                      <div key={j} className="flex items-start gap-2 mb-1">
                        <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full" style={{ background: '#3D5C4A' }} />
                        <p className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{p}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              {/* Responsive code snippet */}
              <div className="mt-4 p-3 rounded overflow-x-auto" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(110,231,160,0.08)' }}>
                <pre className="text-xs leading-relaxed" style={{ color: '#6B8F7B' }}>{`// レスポンシブ対応
const layout = { autosize: true, margin: { l: 50, r: 50, t: 50, b: 50 } };
Plotly.newPlot('graph-div', data, layout, { responsive: true });`}</pre>
              </div>
            </ScrollReveal>
          </section>

          {/* ===== 04 RESULTS ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.22}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>04</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>成果・インパクト</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              {/* Stat cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                {[
                  { value: '197', label: 'commits', sub: '約1年の開発' },
                  { value: '~70%', label: '検索時間削減', sub: '地域フィルター' },
                  { value: '数百台', label: 'デバイス管理', sub: '1画面で把握' },
                  { value: '3種', label: 'デバイスタイプ', sub: '専用UI設計' },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded text-center" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.12)' }}>
                    <p className="text-xl sm:text-2xl font-light mb-1" style={{ color: '#6EE7A0', fontFamily: '"SF Mono","Fira Code",monospace' }}>{stat.value}</p>
                    <p className="text-xs tracking-wider mb-0.5" style={{ color: '#C8D6CF' }}>{stat.label}</p>
                    <p className="text-xs" style={{ color: '#3D5C4A' }}>{stat.sub}</p>
                  </div>
                ))}
              </div>
              {/* Business impact */}
              <div className="p-5 rounded" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.15)' }}>
                <p className="text-xs tracking-widest mb-3" style={{ color: '#3D5C4A' }}>BUSINESS IMPACT</p>
                {[
                  '可視化強化 — ヒートマップにより数百台のデバイス状況を1画面で直感的に把握可能に',
                  '運用効率化 — 地域フィルターによるデータ検索時間を約70%削減',
                  '意思決定支援 — グラフによる視覚的データ分析で、現場課題を迅速に把握',
                  'ユーザビリティ — 直感的UIで非技術者でも簡単にデータ分析が可能に',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 mb-2">
                    <span className="mt-0.5 flex-shrink-0" style={{ color: '#6EE7A0', fontSize: '10px' }}>▸</span>
                    <p className="text-xs leading-relaxed" style={{ color: '#C8D6CF' }}>{item}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* ===== 05 SKILLS ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.24}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>05</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>習得スキル</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: 'データ可視化 ⭐', items: ['Plotly.jsによる高度なインタラクティブグラフ実装','大量データの効率的な描画手法','UI/UXを考慮したデータプレゼンテーション','動的スケール、ホバーツールチップ、ズーム機能'] },
                  { title: 'JavaScript開発', items: ['ES6の活用（アロー関数、テンプレートリテラル等）','DOM操作とイベント処理','非同期処理の理解と実装','動的UIの実装とパフォーマンス最適化'] },
                  { title: 'UI/UX設計', items: ['操作性を考慮したフィルター機能設計','視認性重視のカラーコーディング','レスポンシブデザインの実装','一貫性のあるUI設計'] },
                  { title: 'データ処理', items: ['時系列データの前処理と集計','SQL / NoSQLクエリによるデータ取得','パフォーマンスを意識したデータ処理','バッチ処理（GCP Cloud Run Jobs）'] },
                ].map((block, i) => (
                  <div key={i} className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                    <h3 className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>{block.title}</h3>
                    {block.items.map((item, j) => (
                      <p key={j} className="text-xs mb-1.5 leading-relaxed" style={{ color: '#6B8F7B' }}>· {item}</p>
                    ))}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>

          {/* ===== 06 FUTURE ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.26}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs tracking-widest" style={{ color: '#6EE7A0' }}>06</span>
                <h2 className="text-lg font-light tracking-wider" style={{ color: '#C8D6CF' }}>今後の展望</h2>
                <div className="flex-1 h-px" style={{ background: 'rgba(110,231,160,0.1)' }} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <p className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>技術面</p>
                  {['React/Vueなどモダンフレームワークの習得','D3.jsによるより高度なカスタムグラフ実装','TypeScriptによる型安全なコード記述'].map((s, i) => (
                    <p key={i} className="text-xs mb-1.5 leading-relaxed" style={{ color: '#6B8F7B' }}>· {s}</p>
                  ))}
                </div>
                <div className="p-4 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <p className="text-xs tracking-wider mb-3" style={{ color: '#6EE7A0' }}>機能面</p>
                  {['リアルタイム更新ダッシュボード','カスタムグラフ作成機能','ユーザー設定保存機能'].map((s, i) => (
                    <p key={i} className="text-xs mb-1.5 leading-relaxed" style={{ color: '#6B8F7B' }}>· {s}</p>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </section>

          {/* ===== CONCLUSION ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-5 max-w-4xl mx-auto">
            <ScrollReveal delay={0.28}>
              <div className="p-5 rounded" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.15)' }}>
                <p className="text-xs tracking-widest mb-3" style={{ color: '#3D5C4A' }}>CONCLUSION</p>
                <p className="text-sm leading-loose" style={{ color: '#C8D6CF' }}>
                  このプロジェクトを通じて、<span style={{ color: '#6EE7A0' }}>Plotly.jsを活用したデータ可視化開発</span>を中心にIoTデバイス管理システムのUI開発を担当。
                  特に<span style={{ color: '#6EE7A0' }}>ヒートマップ機能</span>や<span style={{ color: '#6EE7A0' }}>デバイスタイプ別分析ダッシュボード</span>の実装を通じて、
                  大量データの効率的な可視化手法とユーザーフレンドリーなUI設計のスキルを習得しました。
                </p>
              </div>
            </ScrollReveal>
          </section>

          {/* ===== NEXT PROJECT + CTA ===== */}
          <section className="px-4 sm:px-6 md:px-12 py-8 max-w-4xl mx-auto">
            <ScrollReveal delay={0.28}>
              <div className="h-px w-full mb-8" style={{ background: 'linear-gradient(to right, rgba(110,231,160,0.3), transparent)' }} />
              {/* Next project card */}
              <p className="text-xs tracking-widest mb-4" style={{ color: '#3D5C4A' }}>NEXT PROJECT</p>
              <button onClick={() => { const next = devProjects.find(p => p.id === 1); if (next) { setDetailProject(next); window.scrollTo({ top: 0, behavior: 'instant' }); }}}
                className="w-full text-left p-5 rounded transition-all duration-300 hover:translate-x-1 group" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm tracking-wider mb-1 group-hover:underline" style={{ color: '#6EE7A0' }}>Portfolio Site</h3>
                    <p className="text-xs" style={{ color: '#6B8F7B' }}>React + AI協業マルチタブポートフォリオ</p>
                  </div>
                  <span className="text-lg transition-transform group-hover:translate-x-1" style={{ color: '#6EE7A0' }}>→</span>
                </div>
              </button>
              {/* CTA */}
              <div className="mt-8 p-5 rounded text-center" style={{ background: 'rgba(110,231,160,0.04)', border: '1px solid rgba(110,231,160,0.12)' }}>
                <p className="text-xs tracking-wider mb-4" style={{ color: '#C8D6CF' }}>プロジェクトに興味を持っていただけましたか？</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="mailto:your@email.com" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded text-xs tracking-wider transition-all duration-300 hover:scale-105" style={{ background: '#6EE7A0', color: '#0A0F0D' }}>Contact</a>
                  <a href="https://github.com/Furechi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded text-xs tracking-wider transition-all duration-300 hover:scale-105" style={{ border: '1px solid rgba(110,231,160,0.2)', color: '#6EE7A0' }}>
                    <GithubIcon size={14} style={{ color: '#6EE7A0' }} strokeWidth={1.5} /> GitHub
                  </a>
                </div>
              </div>
              {/* Back link */}
              <div className="mt-6">
                <button onClick={() => setDetailProject(null)} className="flex items-center gap-2 text-xs tracking-wider transition-all duration-300 hover:gap-3" style={{ color: '#6EE7A0' }}>← Projects に戻る</button>
              </div>
            </ScrollReveal>
          </section>
          </>)}
        </div>

      ) : isDev ? (
        /* ============================================================
           DEV TAB
           ============================================================ */
        <>
          <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 sm:px-6 pt-20">
            <div className="text-center relative w-full max-w-lg mx-auto">
              <ScrollReveal>
                <div className="mb-12 sm:mb-16">
                  <p className="text-lg sm:text-xl md:text-2xl font-light tracking-widest leading-relaxed" style={{ color: 'rgba(110,231,160,0.85)' }}>創ることが、好き。</p>
                  <div className="text-xs sm:text-sm tracking-widest mt-3" style={{ color: theme.muted, minHeight: '20px' }}><TypedText text={heroSubtitle} delay={600} /></div>
                  <div className="mt-4 mx-auto" style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, rgba(110,231,160,0.4), transparent)' }} />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="relative mb-8"><p className="text-base sm:text-lg tracking-widest" style={{ color: theme.muted }}>Furechi</p></div>
                <p className="text-sm sm:text-base mb-6 tracking-widest" style={{ color: theme.muted }}>UI開発 / データ可視化 / AI活用</p>
              </ScrollReveal>

              {/* ---- Dev Bio ---- */}
              <ScrollReveal delay={0.3}>
                <div className="max-w-md mx-auto mb-10 text-left p-5 rounded" style={{ background: 'rgba(110,231,160,0.03)', border: '1px solid rgba(110,231,160,0.1)' }}>
                  <p className="text-xs sm:text-sm leading-loose" style={{ color: '#C8D6CF' }}>
                    業務システムのUI開発やデータ分析を経験した後、
                    <span style={{ color: '#6EE7A0' }}>Plotly.jsによるデータ可視化</span>や
                    <span style={{ color: '#6EE7A0' }}>Reactによるフロントエンド開発</span>に注力しています。
                    Claude AIとの協業開発にも取り組み、このサイト自体がAI協業の成果物です。
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {['React','Plotly.js','JavaScript','Tailwind CSS','Flask','GCP','Claude AI'].map(s =>
                      <span key={s} className="text-xs px-2 py-1" style={{ color: '#6EE7A0', border: '1px solid rgba(110,231,160,0.15)', borderRadius: '2px' }}>{s}</span>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <div className="flex gap-4 justify-center">
                  <a href="https://github.com/Furechi" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-5 py-2.5 rounded transition-all duration-300 hover:scale-105" style={{ border: `1px solid ${theme.border}`, color: theme.muted }}>
                    <GithubIcon size={16} style={{ color: theme.muted }} strokeWidth={1.5} />
                    <span className="text-xs tracking-wider">GitHub</span>
                  </a>
                  <a href="mailto:your@email.com" className="group flex items-center gap-2 px-5 py-2.5 rounded transition-all duration-300 hover:scale-105" style={{ background: '#6EE7A0', color: '#0A0F0D' }}>
                    <span className="text-xs tracking-wider font-medium">Contact</span>
                  </a>
                </div>
              </ScrollReveal>
            </div>
            <div className="absolute bottom-8 sm:bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
              <span className="text-xs tracking-widest" style={{ color: theme.subtle, animation: 'scrollPulse 2s ease-in-out infinite' }}>SCROLL</span>
              <div className="w-px h-10 sm:h-16" style={{ background: `linear-gradient(to bottom, ${theme.accent}, transparent)` }} />
            </div>
          </section>

          {/* Commit Garden */}
          <CommitGarden theme={theme} />

          <SectionDivider theme={theme} />

          {/* Dev Projects */}
          <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 relative z-10">
            <div className="max-w-3xl mx-auto">
              <ScrollReveal><div className="mb-12 text-center"><span className="text-xs tracking-widest block mb-2" style={{ color: theme.subtle }}>02</span><h2 className="text-2xl sm:text-3xl font-light tracking-wider" style={{ color: theme.accent }}>Projects</h2></div></ScrollReveal>
              <div className="flex flex-col gap-4">
                {devProjects.map((project, i) => (
                  <ScrollReveal key={project.id} delay={i * 0.1}><TiltCard onClick={() => project.detail ? (setDetailProject(project), window.scrollTo(0, 0)) : window.open(project.url, '_blank')} className="cursor-pointer">
                    <div className="group p-5 sm:p-6 transition-all duration-300" style={{ background: theme.card, border: `1px solid ${theme.border}`, borderRadius: '0.25rem' }}>
                      <div className="flex items-start justify-between gap-4"><div><h3 className="text-base sm:text-lg font-light tracking-wider mb-2 group-hover:underline" style={{ color: theme.accent }}>{project.title}</h3><p className="text-xs sm:text-sm mb-3" style={{ color: theme.muted }}>{project.desc}</p><div className="flex flex-wrap gap-2">{project.tech.map(t => <span key={t} className="text-xs px-2 py-1" style={{ color: theme.accent, border: `1px solid ${theme.border}`, borderRadius: '0.125rem' }}>{t}</span>)}</div></div><ExternalLink size={16} className="flex-shrink-0 mt-1" style={{ color: theme.subtle }} /></div>
                    </div>
                  </TiltCard></ScrollReveal>
                ))}
              </div>
            </div>
          </section>
          <SectionDivider theme={theme} />

          {/* Career */}
          <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 relative z-10" style={{ background: 'rgba(110,231,160,0.03)' }}>
            <div className="max-w-3xl mx-auto">
              <ScrollReveal><div className="mb-12 text-center"><span className="text-xs tracking-widest block mb-2" style={{ color: theme.subtle }}>03</span><h2 className="text-2xl sm:text-3xl font-light tracking-wider" style={{ color: theme.accent }}>Career</h2></div></ScrollReveal>
              {[
                { period: '2024.07 — 2026.03', role: 'UI開発', desc: 'SaaS型AIツールを活用した機器管理アプリのUI作成', tech: 'AI SaaS / UI設計' },
                { period: '2021.11 — 2023.10', role: '社内SE', desc: 'Qlik Senseを利用したデータ分析業務', tech: 'Qlik Sense / データ分析' },
                { period: '2019.04 — 2021.03', role: '営業・ヘルプデスク', desc: 'グループウェア製品の営業活動', tech: '営業 / ヘルプデスク' },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.1}><div className="p-5 mb-4 transition-all duration-300 hover:translate-x-1" style={{ background: theme.card, border: `1px solid ${theme.border}`, borderRadius: '0.25rem', borderLeft: `3px solid ${theme.accent}` }}><div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 mb-2"><h3 className="text-sm sm:text-base font-light tracking-wider" style={{ color: theme.accent }}>{item.role}</h3><span className="text-xs tracking-widest flex-shrink-0" style={{ color: theme.subtle }}>{item.period}</span></div><p className="text-xs sm:text-sm mb-2" style={{ color: theme.muted }}>{item.desc}</p><p className="text-xs" style={{ color: theme.subtle }}>{item.tech}</p></div></ScrollReveal>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 relative z-10">
            <div className="max-w-3xl mx-auto">
              <ScrollReveal>
                <div className="mb-8 text-center">
                  <span className="text-xs tracking-widest block mb-2" style={{ color: theme.subtle }}>04</span>
                  <h2 className="text-2xl sm:text-3xl font-light tracking-wider" style={{ color: theme.accent }}>Contact</h2>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <div className="p-6 sm:p-8 rounded text-center" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
                  <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: theme.muted }}>
                    お仕事のご相談等<br className="hidden sm:inline" />お気軽にご連絡ください。
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href="mailto:your@email.com" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded text-sm tracking-wider transition-all duration-300 hover:scale-105" style={{ background: '#6EE7A0', color: '#0A0F0D' }}>
                      <span>✉</span> <span>your@email.com</span>
                    </a>
                    <a href="https://github.com/Furechi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded text-sm tracking-wider transition-all duration-300 hover:scale-105" style={{ border: `1px solid ${theme.border}`, color: theme.muted }}>
                      <GithubIcon size={16} style={{ color: theme.muted }} strokeWidth={1.5} /> <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          <footer className="py-8 px-4 text-center relative z-10" style={{ borderTop: `1px solid ${theme.border}` }}>
            <p className="text-xs tracking-widest" style={{ color: theme.subtle }}>© 2025 Furechi</p>
          </footer>
        </>

      ) : (
        /* ============================================================
           ILLUSTRATION / HANDMADE TAB
           ============================================================ */
        <>
          {/* HERO — with background video for illustration tab */}
          <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4 sm:px-6 pt-20" style={{ overflow: 'hidden' }}>
            {/* Hero background video (MV highlight loop) — illustration only */}
            {!isHandmade && featuredMV?.videoUrl && (
              <HeroBgVideo src={featuredMV.videoUrl} poster={featuredMV.thumbnail} />
            )}

            <div className="text-center relative w-full max-w-lg mx-auto" style={{ zIndex: 2 }}>
              <ScrollReveal>
                <div className="mb-12 sm:mb-16">
                  <p className="text-lg sm:text-xl md:text-2xl font-light tracking-widest leading-relaxed" style={{ color: isHandmade ? theme.text : 'rgba(255,255,255,0.9)' }}>
                    創ることが、好き。
                  </p>
                  <p className="text-xs sm:text-sm tracking-widest mt-2" style={{ color: isHandmade ? theme.muted : 'rgba(255,255,255,0.5)' }}>{heroSubtitle}</p>
                  <div className="mt-4 mx-auto" style={{ width: '40px', height: '1px', background: isHandmade ? `linear-gradient(to right, transparent, ${theme.accent}, transparent)` : 'linear-gradient(to right, transparent, rgba(255,255,255,0.4), transparent)' }} />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-light tracking-widest mb-3 sm:mb-4" style={{ color: theme.accent }}>フレち</h1>
                <p className="text-base sm:text-lg tracking-widest mb-4" style={{ color: isHandmade ? theme.muted : 'rgba(255,255,255,0.5)' }}>Furechi</p>
                <p className="text-sm sm:text-base mb-4 tracking-widest" style={{ color: isHandmade ? theme.muted : 'rgba(255,255,255,0.5)' }}>
                  {isHandmade ? '手編みのぬくもりを届ける' : 'イラスト / アニメーション / MV'}
                </p>

                {/* Tab-specific bio */}
                <div className="max-w-sm mx-auto mb-8 px-2">
                  <p className="text-xs sm:text-sm leading-loose" style={{ color: isHandmade ? theme.muted : 'rgba(255,255,255,0.45)' }}>
                    {isHandmade
                      ? '棒針・かぎ針で帽子やマフラーを制作しています。素材の手触りと色合いを大切に、使う人の日常にそっと寄り添うものを。'
                      : '楽曲の世界観をアニメーションMVとして映像化しています。光と影、静寂と動きのコントラストで物語を描きます。'}
                  </p>
                </div>

                {/* Mini visualizer in hero (illustration only) */}
                {!isHandmade && (
                  <div style={{ height: '24px', maxWidth: '300px', margin: '0 auto 24px', opacity: 0.4 }}>
                    <AudioVisualizer playing={true} color="rgba(255,255,255,0.5)" barCount={40} />
                  </div>
                )}

                <div className="flex gap-4 sm:gap-6 justify-center">
                  {(isHandmade ? handmadeSocials : illustrationSocials).map((social) => (
                    <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer"
                      className="group p-3 rounded-full transition-all duration-300 hover:scale-110"
                      style={{ background: isHandmade ? 'rgba(232,160,160,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${isHandmade ? theme.border : 'rgba(255,255,255,0.12)'}` }}>
                      <social.icon size={18} style={{ color: isHandmade ? theme.muted : 'rgba(255,255,255,0.5)' }} strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <div className="absolute bottom-8 sm:bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3" style={{ zIndex: 2 }}>
              <span className="text-xs tracking-widest" style={{ color: theme.subtle, animation: 'scrollPulse 2s ease-in-out infinite' }}>SCROLL</span>
              <div className="w-px h-10 sm:h-16" style={{ background: `linear-gradient(to bottom, ${theme.accent}, transparent)` }} />
            </div>
          </section>

          {isHandmade && <SectionDivider theme={theme} variant="wave" />}

          {/* ---- FEATURED MV SECTION (illustration only) ---- */}
          {!isHandmade && featuredMV && (
            <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 relative z-10" style={{ background: 'rgba(255,255,255,0.01)' }}>
              <div className="max-w-5xl mx-auto">
                <ScrollReveal>
                  <div className="mb-10 text-center">
                    <span className="text-xs tracking-widest block mb-2" style={{ color: theme.subtle }}>FEATURED</span>
                    <h2 className="text-2xl sm:text-3xl font-light tracking-wider" style={{ color: theme.accent }}>最新MV</h2>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <div style={{
                    position: 'relative', borderRadius: '12px', overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer',
                  }}
                  onClick={() => setTheaterWork(featuredMV)}>
                    {/* Thumbnail */}
                    <div style={{ aspectRatio: '21/9', position: 'relative' }}>
                      <img src={featuredMV.thumbnail} alt={featuredMV.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5)' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(8,8,8,0.8), transparent 50%, rgba(8,8,8,0.4))' }} />

                      {/* Play button */}
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{
                          width: '72px', height: '72px', borderRadius: '50%',
                          border: '2px solid rgba(255,255,255,0.4)', background: 'rgba(0,0,0,0.3)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          backdropFilter: 'blur(4px)', animation: 'pulseGlow 2.5s ease-in-out infinite',
                          transition: 'all 0.3s',
                        }}>
                          <Play size={28} fill="#fff" color="#fff" style={{ marginLeft: '3px' }} />
                        </div>
                      </div>

                      {/* Info overlay */}
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                          <span style={{ fontSize: '10px', letterSpacing: '0.15em', padding: '3px 10px', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '20px', color: 'rgba(255,255,255,0.8)' }}>NEW MV</span>
                          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>{featuredMV.duration}</span>
                        </div>
                        <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '24px', fontWeight: 300, letterSpacing: '0.1em', color: '#fff', marginBottom: '4px' }}>{featuredMV.title}</h3>
                        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Music size={12} /> {featuredMV.musicCredit}
                        </p>
                        {/* Visualizer bar */}
                        <div style={{ height: '16px', marginTop: '12px', opacity: 0.5 }}>
                          <AudioVisualizer playing={true} color="rgba(255,255,255,0.4)" barCount={48} />
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                {/* "See making-of" link */}
                <ScrollReveal delay={0.2}>
                  <div style={{ textAlign: 'center', marginTop: '16px' }}>
                    <button onClick={() => { setMvDetailWork(featuredMV); window.scrollTo({ top: 0, behavior: 'instant' }); }}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        background: 'none', border: 'none', color: '#888', fontSize: '12px',
                        letterSpacing: '0.15em', cursor: 'pointer', transition: 'color 0.3s',
                        padding: '8px 16px',
                      }}
                      onMouseEnter={e => { e.target.style.color = '#fff'; }}
                      onMouseLeave={e => { e.target.style.color = '#888'; }}
                    >
                      制作プロセスを見る <ChevronRight size={14} />
                    </button>
                  </div>
                </ScrollReveal>
              </div>
            </section>
          )}

          <SectionDivider theme={theme} />

          {/* WORKS GALLERY */}
          <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 relative z-10">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <div className="mb-12 sm:mb-16 text-center">
                  <span className="text-xs tracking-widest block mb-2" style={{ color: theme.subtle }}>{isHandmade ? '01' : '02'}</span>
                  <h2 className="text-3xl sm:text-4xl font-light tracking-wider" style={{ color: theme.accent }}>{isHandmade ? '作品一覧' : '作品'}</h2>
                  <span className="text-sm tracking-widest mt-2 block" style={{ color: theme.muted }}>WORKS</span>
                </div>
              </ScrollReveal>

              {/* Filter */}
              {!isHandmade && (
                <ScrollReveal delay={0.1}>
                  <div className="flex justify-center gap-6 mb-12">
                    {['all', 'mv', 'illustration', 'animation'].map((f) => (
                      <button key={f} onClick={() => setActiveFilter(f)}
                        className="text-xs tracking-widest transition-all duration-300 pb-1"
                        style={{ color: activeFilter === f ? theme.accent : theme.muted, borderBottom: activeFilter === f ? `1px solid ${theme.accent}` : '1px solid transparent' }}>
                        {f === 'all' ? 'ALL' : f === 'mv' ? 'MV' : f === 'illustration' ? 'ILLUSTRATION' : 'ANIMATION'}
                      </button>
                    ))}
                  </div>
                </ScrollReveal>
              )}

              {/* Grid */}
              <div className={`grid ${isHandmade ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'} gap-4 sm:gap-6`}>
                {(isHandmade ? handmadeWorks : filteredWorks).map((work, idx) => (
                  <ScrollReveal key={work.id} delay={idx * 0.08}>
                    <TiltCard
                      className="cursor-pointer"
                      onClick={() => {
                        if (work.category === 'mv') {
                          if (work.makingOf) { setMvDetailWork(work); window.scrollTo({ top: 0, behavior: 'instant' }); }
                          else setTheaterWork(work);
                        } else if (work.videoUrl) setTheaterWork(work);
                      }}
                    >
                      <div className="relative overflow-hidden group"
                        style={{ borderRadius: isHandmade ? '1.5rem' : '0.25rem', aspectRatio: isHandmade ? '3/4' : work.category === 'mv' ? '16/9' : '4/3', border: `1px solid ${theme.border}` }}
                        onMouseEnter={() => { setHoveredWork(work.id); if (work.videoUrl && videoRefs.current[work.id]) videoRefs.current[work.id].play(); }}
                        onMouseLeave={() => { setHoveredWork(null); if (work.videoUrl && videoRefs.current[work.id]) { videoRefs.current[work.id].pause(); videoRefs.current[work.id].currentTime = 0; } }}
                      >
                        {work.videoUrl && <video ref={el => { if (el) videoRefs.current[work.id] = el; }} src={work.videoUrl} muted loop playsInline className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500" style={{ opacity: hoveredWork === work.id ? 1 : 0 }} />}
                        <img src={work.thumbnail} alt={work.title} className="w-full h-full object-cover transition-all duration-700" style={{ filter: isHandmade ? 'none' : (hoveredWork === work.id ? 'grayscale(0%) brightness(0.6)' : 'grayscale(100%) contrast(1.1)'), transform: hoveredWork === work.id ? 'scale(1.05)' : 'scale(1)' }} />
                        <div className="absolute inset-0" style={{ background: isHandmade ? 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)' : 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.4) 100%)' }} />

                        {/* MV badge */}
                        {work.category === 'mv' && (
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <span style={{ fontSize: '10px', letterSpacing: '0.15em', padding: '3px 10px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '20px', color: '#fff', backdropFilter: 'blur(4px)' }}>
                              {work.featured ? '✦ NEW MV' : 'MV'}
                            </span>
                          </div>
                        )}

                        {isHandmade && work.color && <div className="absolute top-3 right-3 w-4 h-4 rounded-full shadow-lg" style={{ background: work.color }} />}

                        {/* Play icon for video works */}
                        {(work.videoUrl || work.youtubeId) && hoveredWork !== work.id && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)' }}>
                              <Play size={18} fill="rgba(255,255,255,0.8)" color="rgba(255,255,255,0.8)" style={{ marginLeft: '2px' }} />
                            </div>
                          </div>
                        )}

                        {/* Bottom info */}
                        <div className="absolute bottom-0 left-0 right-0 p-4" style={{ transform: hoveredWork === work.id ? 'translateY(0)' : 'translateY(4px)', transition: 'transform 0.3s' }}>
                          <h3 className={`font-light tracking-wider mb-1 ${isHandmade ? 'text-sm text-white' : 'text-lg text-white'}`}>{work.title}</h3>
                          {work.titleEn && <p className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{work.titleEn}</p>}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {work.desc && <p className="text-xs" style={{ color: isHandmade ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.5)' }}>{work.desc}</p>}
                          </div>
                          {work.duration && <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>{work.duration}</p>}
                          {/* Mini visualizer on MV cards */}
                          {work.category === 'mv' && hoveredWork === work.id && (
                            <div style={{ height: '12px', marginTop: '8px', opacity: 0.5 }}>
                              <AudioVisualizer playing={true} color="rgba(255,255,255,0.5)" barCount={24} />
                            </div>
                          )}
                        </div>
                      </div>
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </div>

              {isHandmade && (
                <ScrollReveal delay={0.2}><div className="mt-12 text-center"><a href="https://minne.com/@your-shop" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-300 hover:scale-105" style={{ background: theme.accent, color: '#fff', boxShadow: '0 4px 20px rgba(232,160,160,0.3)' }}><ShoppingBag size={18} strokeWidth={1.5} /><span className="text-sm tracking-widest">minneで購入する</span></a></div></ScrollReveal>
              )}
            </div>
          </section>

          {/* ---- COMING SOON (illustration only) ---- */}
          {!isHandmade && comingSoonWorks.length > 0 && (
            <>
              <SectionDivider theme={theme} />
              <section className="py-16 px-4 sm:px-6 md:px-12 relative z-10">
                <div className="max-w-3xl mx-auto">
                  <ScrollReveal>
                    <div className="mb-10 text-center">
                      <span className="text-xs tracking-widest block mb-2" style={{ color: theme.subtle }}>COMING SOON</span>
                      <h2 className="text-2xl sm:text-3xl font-light tracking-wider" style={{ color: theme.accent }}>制作中</h2>
                    </div>
                  </ScrollReveal>
                  <div className="flex flex-col gap-4">
                    {comingSoonWorks.map((w, i) => (
                      <ScrollReveal key={w.id} delay={i * 0.1}>
                        <div style={{
                          padding: '20px 24px', background: 'rgba(255,255,255,0.02)',
                          border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px',
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <h3 style={{ fontSize: '15px', fontWeight: 300, letterSpacing: '0.1em', color: '#ccc' }}>{w.title}</h3>
                            <span style={{ fontSize: '10px', letterSpacing: '0.15em', padding: '3px 10px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', color: '#888' }}>{w.status}</span>
                          </div>
                          <p style={{ fontSize: '12px', color: '#555', marginBottom: '12px' }}>{w.desc}</p>
                          {/* Progress bar */}
                          <div style={{ height: '3px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{
                              height: '100%', width: `${w.progress}%`, borderRadius: '2px',
                              background: 'linear-gradient(90deg, rgba(255,255,255,0.15), rgba(255,255,255,0.3))',
                              backgroundSize: '200% 100%', animation: 'progressShimmer 2s linear infinite',
                              transition: 'width 1s ease',
                            }} />
                          </div>
                          <p style={{ fontSize: '10px', color: '#444', marginTop: '6px', textAlign: 'right' }}>{w.progress}%</p>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          <SectionDivider theme={theme} variant={isHandmade ? 'wave' : 'default'} />

          {/* ABOUT */}
          <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 relative z-10" style={{ background: isHandmade ? 'rgba(232,160,160,0.08)' : 'rgba(255,255,255,0.02)' }}>
            <div className="max-w-6xl mx-auto">
              <ScrollReveal><div className="mb-12 sm:mb-16 text-center"><span className="text-xs tracking-widest block mb-2" style={{ color: theme.subtle }}>{isHandmade ? '02' : '03'}</span><h2 className="text-3xl sm:text-4xl font-light tracking-wider" style={{ color: theme.accent }}>私について</h2><span className="text-sm tracking-widest mt-2 block" style={{ color: theme.muted }}>ABOUT</span></div></ScrollReveal>
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-start">
                <ScrollReveal>
                  <div className="flex-shrink-0"><div className="relative w-56 h-72 sm:w-64 sm:h-80 cursor-pointer" onMouseEnter={() => setAvatarHovered(true)} onMouseLeave={() => setAvatarHovered(false)}><div className="absolute inset-0 overflow-hidden transition-all duration-300" style={{ borderRadius: isHandmade ? '2rem' : '0.5rem', border: `2px solid ${theme.border}` }}><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80" alt="Profile" className="w-full h-full object-cover transition-all duration-500" style={{ filter: avatarHovered ? (isHandmade ? 'brightness(0.7)' : 'grayscale(100%) brightness(0.3)') : (isHandmade ? 'none' : 'grayscale(100%) contrast(1.1)') }} /></div></div></div>
                </ScrollReveal>
                <ScrollReveal delay={0.15}>
                  <div className="flex-1 lg:pt-4 text-center">
                    <p className="text-xl sm:text-2xl font-light leading-relaxed mb-6" style={{ color: theme.accent }}>
                      {isHandmade ? <>ひと目ひと目、<br />丁寧に想いを編む。</> : <>光と影の境界に立ち、<br />その曖昧な美しさを捉える。</>}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed mb-4" style={{ color: theme.muted }}>
                      {isHandmade ? '素材の手触りや色合いを大切に、ひとつひとつ手編みで制作しています。' : '2023年よりイラスト・アニメーション制作を始めました。最近はアニメMVの制作に力を入れています。'}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: theme.muted }}>
                      {isHandmade ? '帽子、マフラー、バッグ、コースターなど、暮らしに寄り添う小物を中心に制作中です。' : '楽曲の世界観を映像で表現することに情熱を持っています。観る人の心の奥に静かに触れるMVを目指しています。'}
                    </p>
                    <div className="pt-6" style={{ borderTop: `1px solid ${theme.border}` }}>
                      <p className="text-xs sm:text-sm" style={{ color: theme.subtle }}>{isHandmade ? 'オーダーメイドもお受けしています。' : 'MV制作・イラスト・アニメーションのご依頼をお受けしています。'}</p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              <ScrollReveal delay={0.2}>
                <div className="mt-16 text-center">
                  <h4 className="text-sm tracking-widest mb-6 flex items-center justify-center gap-4" style={{ color: theme.muted }}><div className="w-12 h-px" style={{ background: theme.border }} /><span>{isHandmade ? 'つくれるもの' : '表現領域'}</span><div className="w-12 h-px" style={{ background: theme.border }} /></h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-2xl mx-auto">
                    {(isHandmade ? ['帽子・ベレー帽','マフラー・スヌード','コースター・小物','オーダーメイド'] : ['アニメMV','イラストレーション','ショートアニメーション','コンセプトアート']).map((skill, i) => (
                      <div key={skill} className="p-3 transition-all duration-300 hover:scale-105" style={{ background: isHandmade ? 'rgba(232,160,160,0.1)' : 'rgba(255,255,255,0.03)', borderRadius: isHandmade ? '1rem' : '0.25rem', border: `1px solid ${theme.border}`, animation: `staggerIn 0.5s ease ${i * 0.08}s both` }}><span className="text-xs sm:text-sm">{skill}</span></div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* CONTACT CTA */}
          <section className="py-16 sm:py-24 px-4 text-center relative z-10">
            <ScrollReveal>
              <h2 className="text-2xl sm:text-3xl font-light tracking-wider mb-8" style={{ color: theme.accent }}>{isHandmade ? 'ご購入・オーダー' : 'ご依頼・ご相談'}</h2>
              <p className="text-sm sm:text-base mb-10 max-w-md mx-auto" style={{ color: theme.muted }}>
                {isHandmade ? '作品はminneにて販売中です。\nオーダーメイドのご相談もお気軽にどうぞ。' : 'アニメMV・イラスト・ショートアニメなど、\nあなたの楽曲や想いを映像にします。'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:your@email.com" className="inline-flex items-center justify-center gap-3 px-8 py-4 transition-all duration-300 hover:scale-105" style={{ background: isHandmade ? 'transparent' : theme.accent, color: isHandmade ? theme.accent : '#000', border: `2px solid ${theme.accent}`, borderRadius: isHandmade ? '2rem' : '0' }}><span className="tracking-widest text-sm">CONTACT</span></a>
                {isHandmade && <a href="https://minne.com/@your-shop" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full transition-all duration-300 hover:scale-105" style={{ background: theme.accent, color: '#fff' }}><ShoppingBag size={18} /><span className="tracking-widest text-sm">minne SHOP</span></a>}
              </div>
            </ScrollReveal>
          </section>

          <footer className="py-8 px-4 text-center relative z-10" style={{ borderTop: `1px solid ${theme.border}` }}>
            <div className="flex justify-center gap-4 mb-4">{(isHandmade ? handmadeSocials : illustrationSocials).map(s => <a key={`f-${s.name}`} href={s.url} target="_blank" rel="noopener noreferrer" className="p-2"><s.icon size={16} style={{ color: theme.subtle }} strokeWidth={1.5} /></a>)}</div>
            <p className="text-xs tracking-widest" style={{ color: theme.subtle }}>© 2025 Furechi</p>
          </footer>
        </>
      )}

      {/* Bottom tab hint */}
      {!isDev && !mvDetailWork && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <button onClick={() => switchTab(isHandmade ? 'illustration' : 'handmade')} className="flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105" style={{ background: isHandmade ? 'rgba(20,20,20,0.9)' : 'rgba(232,160,160,0.9)', color: '#fff', backdropFilter: 'blur(10px)', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
            {isHandmade ? <Palette size={14} /> : <Heart size={14} />}
            <span className="text-xs tracking-wider">{isHandmade ? 'イラスト・MVを見る' : '編み物を見る'}</span>
          </button>
        </div>
      )}

    </div>
  );
}
