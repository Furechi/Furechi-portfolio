/* SITE DATA — Fallback data */

export const fallback_illustrationWorks = [
  {
    id: 1, title: '夜明けの旋律', titleEn: 'Melody of Dawn', category: 'mv', year: '2025',
    desc: '朝焼けの中で目覚める街を描いたアニメーションMV',
    longDesc: '楽曲の持つ「朝焼けの希望感」を、モノクロームから徐々に色づいていくアニメーションで表現。光と影のコントラストを軸に、街が目覚めていく3分間の物語を描きました。',
    duration: '3:24', thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    youtubeId: 'dQw4w9WgXcQ',
    musicCredit: 'アーティスト名 — 夜明けの旋律',
    animCredit: 'Furechi',
    tools: 'Clip Studio Paint / After Effects / Premiere Pro',
    featured: true,
    makingOf: [
      { phase: 'コンセプト', icon: '💡', desc: '楽曲を何度も聴き込み、「モノクロから色が生まれる瞬間」をテーマに設定。朝焼けの街というモチーフで世界観を構築しました。', visual: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80' },
      { phase: '絵コンテ', icon: '📝', desc: '32カット構成の絵コンテを作成。楽曲のBPMに合わせたカット割りで、サビで色が一気に広がる演出を設計。', visual: 'https://images.unsplash.com/photo-1516557070061-c3d1653fa646?w=800&q=80' },
      { phase: 'ラフ動画', icon: '🎬', desc: 'キーフレームとなる主要カットをラフで描き起こし、タイミングを楽曲と合わせて検証。3回のリテイクを経て完成。', visual: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800&q=80' },
      { phase: '仕上げ', icon: '✨', desc: 'クリンナップ、彩色、撮影処理（光エフェクト・パーティクル）を追加。After Effectsでの最終コンポジットとカラーグレーディング。', visual: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80' },
    ],
  },
  {
    id: 2, title: '夜への旅', titleEn: 'Journey to Night', category: 'mv', year: '2024',
    desc: '眠りにつく街を描くアニメーションMV',
    longDesc: '夜が訪れる瞬間の静けさと、街灯がひとつずつ灯る温かさ。「おやすみ」の気持ちを込めた、2分間のショートMV。',
    duration: '2:10', thumbnail: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    musicCredit: 'アーティスト名 — 夜への旅',
    tools: 'Clip Studio Paint / After Effects',
  },
  {
    id: 3, title: '静寂の庭', titleEn: 'Garden of Silence', category: 'illustration', year: '2024',
    desc: '静けさの中に息づく生命', thumbnail: 'https://images.unsplash.com/photo-1516557070061-c3d1653fa646?w=800&q=80',
  },
  {
    id: 4, title: '窓辺にて', titleEn: 'By the Window', category: 'illustration', year: '2024',
    desc: '光と影の境界', thumbnail: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80',
  },
  {
    id: 5, title: '息吹', titleEn: 'Breath', category: 'animation', year: '2023',
    desc: '風に揺れる日常の断片', duration: '0:45',
    thumbnail: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
  },
];

export const fallback_comingSoonWorks = [
  { id: 'cs1', title: '未定タイトル', status: '絵コンテ中', progress: 35, desc: '新曲MVの制作がスタートしました' },
  { id: 'cs2', title: 'コラボMV企画', status: '企画段階', progress: 10, desc: 'ボカロPとのコラボMV企画進行中' },
];

export const fallback_handmadeWorks = [
  { id: 1, title: '冬のベレー帽', desc: 'ウール100%のあたたかいベレー帽', thumbnail: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80', color: '#FFB5BA' },
  { id: 2, title: 'ケーブル編みマフラー', desc: '伝統的なアラン模様のマフラー', thumbnail: 'https://images.unsplash.com/photo-1457545195570-67f207084966?w=800&q=80', color: '#B5D8FF' },
  { id: 3, title: 'コットンのコースター', desc: 'テーブルにそっと彩りを添えて', thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', color: '#C5FFB5' },
  { id: 4, title: 'ミニバッグ', desc: '春色の手編みミニバッグ', thumbnail: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80', color: '#FFE5B5' },
];

export const fallback_devProjects = [
  { id: 1, title: 'Portfolio Site', desc: 'このサイト自体 — React + Tailwind CSS + AI活用によるマルチタブポートフォリオ', tech: ['React', 'Tailwind CSS', 'Claude AI', 'Vite'], url: 'https://github.com/Furechi/portfolio', detail: true },
  { id: 2, title: 'Device Management System', desc: 'IoTデバイス統合管理 — データ可視化機能の強化・分析ダッシュボードUI開発', tech: ['Plotly.js', 'JavaScript', 'Flask', 'GCP'], url: 'https://github.com/Furechi/project', detail: true },
];


export const themeStyles = {
  illustration: { bg: '#080808', text: '#e0e0e0', accent: '#fff', muted: '#888', subtle: '#555', card: '#111', border: 'rgba(255,255,255,0.1)' },
  handmade: { bg: '#FFF9F5', text: '#5D4E4E', accent: '#E8A0A0', muted: '#9D8585', subtle: '#C4B0B0', card: '#FFFFFF', border: 'rgba(232,160,160,0.3)' },
  dev: { bg: '#0A0F0D', text: '#C8D6CF', accent: '#6EE7A0', muted: '#6B8F7B', subtle: '#3D5C4A', card: '#111916', border: 'rgba(110,231,160,0.15)' },
};
