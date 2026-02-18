import { useState, useEffect, useRef } from 'react';
import { ScrollReveal } from './UIUtils';
import { EnergyCan } from './EnergyCan';

/* COMMIT GARDEN */

const GithubIcon = ({ size = 16, style, strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export const GITHUB_CONFIG = {
  owner: 'Furechi',           // ← GitHubユーザー名
  repo: 'furechi-artcraft-dev',                  // ← リポジトリ名（空の場合はサンプルデータで表示）
  author: 'Furechi',          // ← コミット者でフィルタ（空文字で全員分）
  token: '',                 // ← プライベートリポの場合のみ必要
  maxPages: 10,              // ← 最大取得ページ数（1ページ=100件, 10で最大1000件）
};

// コミットメッセージからタイプを自動判別
export const detectCommitType = (message) => {
  const msg = message.toLowerCase();
  // Conventional Commits: "feat:", "fix:", etc.
  if (/^feat[\s(:!]/.test(msg) || /add|追加|実装|新機能|create/.test(msg)) return 'feat';
  if (/^fix[\s(:!]/.test(msg) || /fix|修正|バグ|bug|hotfix/.test(msg)) return 'fix';
  if (/^refactor[\s(:!]/.test(msg) || /refactor|リファクタ|整理|clean/.test(msg)) return 'refactor';
  if (/^style[\s(:!]/.test(msg) || /style|スタイル|css|ui調整|デザイン/.test(msg)) return 'style';
  if (/^docs[\s(:!]/.test(msg) || /docs|readme|ドキュメント|コメント|doc/.test(msg)) return 'docs';
  if (/^(chore|ci|build|test)[\s(:!]/.test(msg) || /chore|merge|bump|version|update dep/.test(msg)) return 'chore';
  // デフォルト: メッセージに「修正」が入ってたらfix、それ以外はfeat
  if (/修正|直/.test(msg)) return 'fix';
  return 'feat';
};

// GitHub API からコミット取得
export const fetchGitHubCommits = async ({ owner, repo, author, token, maxPages }) => {
  const headers = { Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let allCommits = [];
  let page = 1;

  while (page <= maxPages) {
    const params = new URLSearchParams({
      per_page: '100',
      page: String(page),
    });
    if (author) params.set('author', author);

    const url = `https://api.github.com/repos/${owner}/${repo}/commits?${params}`;
    const res = await fetch(url, { headers });

    if (!res.ok) {
      if (res.status === 403) throw new Error('API rate limit exceeded. Token を設定してください。');
      if (res.status === 404) throw new Error('リポジトリが見つかりません。owner/repo を確認してください。');
      if (res.status === 401) throw new Error('認証エラー。Token を確認してください。');
      throw new Error(`GitHub API error: ${res.status}`);
    }

    const data = await res.json();
    if (data.length === 0) break;

    allCommits = allCommits.concat(data.map((c, idx) => ({
      id: allCommits.length + idx,
      hash: c.sha.substring(0, 7),
      message: c.commit.message.split('\n')[0], // 1行目だけ
      date: c.commit.author.date.split('T')[0],
      type: detectCommitType(c.commit.message),
      url: c.html_url,
    })));

    if (data.length < 100) break; // 最後のページ
    page++;
  }

  return allCommits.sort((a, b) => a.date.localeCompare(b.date));
};

// サンプルデータ生成（API未設定 or エラー時のフォールバック）
export const generateSampleCommits = () => {
  const types = ['feat', 'fix', 'refactor', 'style', 'docs', 'chore'];
  const typeWeights = [0.35, 0.25, 0.15, 0.1, 0.08, 0.07];
  const messages = {
    feat: ['ヒートマップ機能追加', 'ダッシュボードUI実装', 'フィルター機能追加', 'スペクトラム分析実装', 'デバイス稼働グラフ追加', 'デバイス分析画面追加', '地域フィルター実装', '稼働率テーブル追加', 'WiFi周波数グラフ', 'ソート機能実装', 'CSV出力機能', 'バッチジョブ追加', '拠点別集計機能', 'レスポンシブ対応', 'ツールチップ追加'],
    fix: ['100%超過バグ修正', 'CSRF除外設定修正', 'デバイスタイプ比較修正', 'フィルター初期化修正', 'グラフ表示崩れ修正', 'API呼び出しエラー修正', 'Null値ハンドリング', 'レイアウト修正'],
    refactor: ['CSS/JS外部化', 'コード整理', 'クエリ最適化', 'コンポーネント分割', 'データ処理効率化'],
    style: ['カラースケール調整', 'UI微調整', 'フォント修正', 'レイアウト改善'],
    docs: ['README更新', 'コメント追加', 'API仕様書更新'],
    chore: ['依存関係更新', '設定ファイル修正'],
  };
  const result = [];
  const startDate = new Date('2025-01-15');
  const totalDays = 390;
  for (let i = 0; i < 197; i++) {
    let rand = Math.random(), cumulative = 0, type = types[0];
    for (let t = 0; t < types.length; t++) { cumulative += typeWeights[t]; if (rand <= cumulative) { type = types[t]; break; } }
    const msgs = messages[type];
    const progress = i / 197;
    const dayOffset = Math.floor(progress * totalDays + (Math.random() - 0.5) * 10);
    const date = new Date(startDate.getTime() + Math.max(0, dayOffset) * 86400000);
    result.push({ id: i, type, message: msgs[Math.floor(Math.random() * msgs.length)], date: date.toISOString().split('T')[0], hash: Math.random().toString(36).substr(2, 7) });
  }
  return result.sort((a, b) => a.date.localeCompare(b.date));
};

export const CommitGarden = ({ theme }) => {
  const gardenRef = useRef(null);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, text: '', date: '', type: '', url: '' });
  const [stacked, setStacked] = useState(new Set());
  const [filter, setFilter] = useState('all');
  const [commits, setCommits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState('sample'); // 'github' | 'sample'
  const [error, setError] = useState(null);

  // Fetch on mount
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      const { owner, repo } = GITHUB_CONFIG;

      if (owner && repo) {
        try {
          const data = await fetchGitHubCommits(GITHUB_CONFIG);
          if (!cancelled) {
            // Re-assign sequential IDs for animation
            const indexed = data.map((c, i) => ({ ...c, id: i }));
            setCommits(indexed);
            setDataSource('github');
          }
        } catch (err) {
          console.warn('GitHub API failed, using sample data:', err.message);
          if (!cancelled) {
            setError(err.message);
            setCommits(generateSampleCommits());
            setDataSource('sample');
          }
        }
      } else {
        // No repo configured — use sample
        if (!cancelled) {
          setCommits(generateSampleCommits());
          setDataSource('sample');
        }
      }
      if (!cancelled) setLoading(false);
    };
    load();
    return () => { cancelled = true; };
  }, []);

  // Staggered stack animation after commits load
  useEffect(() => {
    if (commits.length === 0) return;
    setStacked(new Set());
    const speed = Math.max(5, Math.min(18, 3000 / commits.length)); // auto-adjust speed
    const timers = commits.map((c, i) =>
      setTimeout(() => setStacked(prev => new Set([...prev, c.id])), 200 + i * speed)
    );
    return () => timers.forEach(clearTimeout);
  }, [commits]);

  const colors = {
    feat: '#6EE7A0', fix: '#FF6B6B', refactor: '#F9CA24',
    style: '#A29BFE', docs: '#74B9FF', chore: '#636E72',
  };
  const typeLabels = {
    feat: '新機能', fix: 'バグ修正', refactor: 'リファクタ',
    style: 'スタイル', docs: 'ドキュメント', chore: 'その他',
  };

  const canW = 32;
  const canH = 44;
  const getCansPerRow = (w) => Math.max(8, Math.floor(w / canW));

  const getCanLayout = (total, w) => {
    const perRow = getCansPerRow(w);
    const rows = [];
    let remaining = total, rowIndex = 0;
    while (remaining > 0) {
      const maxInRow = Math.max(3, perRow - rowIndex * 1);
      const inThisRow = Math.min(remaining, maxInRow);
      rows.push(inThisRow);
      remaining -= inThisRow;
      rowIndex++;
    }
    return rows;
  };

  const [containerW, setContainerW] = useState(800);
  useEffect(() => {
    const updateW = () => { if (gardenRef.current) setContainerW(gardenRef.current.offsetWidth); };
    updateW();
    window.addEventListener('resize', updateW);
    return () => window.removeEventListener('resize', updateW);
  }, []);

  const filteredCommits = filter === 'all' ? commits : commits.filter(c => c.type === filter);
  const typeCounts = {};
  commits.forEach(c => { typeCounts[c.type] = (typeCounts[c.type] || 0) + 1; });

  const rows = getCanLayout(filteredCommits.length, containerW);
  const totalRows = rows.length;
  const totalHeight = totalRows * canH + 40;

  let canIndex = 0;
  const canPositions = [];
  for (let row = 0; row < rows.length; row++) {
    const count = rows[row];
    const rowWidth = count * canW;
    const startX = (containerW - rowWidth) / 2;
    const y = totalHeight - (row + 1) * canH;
    for (let col = 0; col < count; col++) {
      if (canIndex < filteredCommits.length) {
        const offsetX = row % 2 === 1 ? canW * 0.5 : 0;
        canPositions.push({ commit: filteredCommits[canIndex], x: startX + col * canW + offsetX, y, row, col });
        canIndex++;
      }
    }
  }

  // Date range label
  const dateRange = commits.length > 0
    ? `${commits[0].date} — ${commits[commits.length - 1].date}`
    : '';

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 relative z-10">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="mb-8 text-center">
            <span className="text-xs tracking-widest block mb-2" style={{ color: theme.subtle }}>FUEL LOG</span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-wider mb-2" style={{ color: theme.accent }}>
              {loading ? '読み込み中...' : `${commits.length}本の燃料`}
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: theme.muted }}>
              1コミット = 1本のエナドリ。開発の燃料を積み上げる。
            </p>
            {/* Data source indicator */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
              <span style={{
                fontSize: '9px', letterSpacing: '0.1em', padding: '2px 8px',
                borderRadius: '10px', display: 'inline-flex', alignItems: 'center', gap: '4px',
                background: dataSource === 'github' ? 'rgba(110,231,160,0.1)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${dataSource === 'github' ? 'rgba(110,231,160,0.25)' : 'rgba(255,255,255,0.08)'}`,
                color: dataSource === 'github' ? theme.accent : theme.muted,
              }}>
                <GithubIcon size={10} style={{ color: 'inherit' }} strokeWidth={2} />
                {dataSource === 'github' ? `${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}` : 'Sample Data'}
              </span>
              {dateRange && <span style={{ fontSize: '9px', color: theme.subtle }}>{dateRange}</span>}
            </div>
            {error && (
              <p style={{ fontSize: '10px', color: '#FF6B6B', marginTop: '6px', opacity: 0.8 }}>
                ⚠ {error}（サンプルデータを表示中）
              </p>
            )}
          </div>
        </ScrollReveal>

        {/* Filter */}
        <ScrollReveal delay={0.1}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
            <button onClick={() => setFilter('all')}
              style={{
                fontSize: '10px', letterSpacing: '0.1em', padding: '4px 12px',
                background: filter === 'all' ? 'rgba(110,231,160,0.15)' : 'transparent',
                border: `1px solid ${filter === 'all' ? 'rgba(110,231,160,0.3)' : theme.border}`,
                borderRadius: '20px', color: filter === 'all' ? theme.accent : theme.muted,
                cursor: 'pointer', transition: 'all 0.3s',
              }}>ALL ({commits.length})</button>
            {Object.entries(colors).map(([type, color]) => (
              typeCounts[type] ? (
                <button key={type} onClick={() => setFilter(filter === type ? 'all' : type)}
                  style={{
                    fontSize: '10px', letterSpacing: '0.1em', padding: '4px 12px',
                    background: filter === type ? `${color}15` : 'transparent',
                    border: `1px solid ${filter === type ? `${color}44` : theme.border}`,
                    borderRadius: '20px', cursor: 'pointer', transition: 'all 0.3s',
                    color: filter === type ? color : theme.muted,
                    display: 'flex', alignItems: 'center', gap: '5px',
                  }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, display: 'inline-block' }} />
                  {typeLabels[type]} ({typeCounts[type]})
                </button>
              ) : null
            ))}
          </div>
        </ScrollReveal>

        {/* Can stacking area */}
        <ScrollReveal delay={0.15}>
          <div ref={gardenRef} style={{
            position: 'relative', width: '100%',
            height: loading ? '320px' : `${Math.max(320, totalHeight + 20)}px`,
            background: 'rgba(110,231,160,0.02)', border: `1px solid ${theme.border}`,
            borderRadius: '12px', overflow: 'hidden',
            transition: 'height 0.5s ease',
          }}>
            {/* Loading state */}
            {loading && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                <div style={{ width: '32px', height: '32px', border: `2px solid ${theme.border}`, borderTopColor: theme.accent, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                <p style={{ fontSize: '11px', color: theme.muted, letterSpacing: '0.1em' }}>
                  {GITHUB_CONFIG.repo ? 'GitHub からデータ取得中...' : 'サンプルデータ生成中...'}
                </p>
              </div>
            )}

            {/* Floor */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '8px', background: 'linear-gradient(to top, rgba(110,231,160,0.15), rgba(110,231,160,0.03))', borderRadius: '0 0 12px 12px' }} />
            <div style={{ position: 'absolute', bottom: '7px', left: '3%', right: '3%', height: '1px', background: 'rgba(110,231,160,0.2)' }} />

            {/* Cans */}
            {!loading && canPositions.map(({ commit, x, y, row, col }) => {
              const isStacked = stacked.has(commit.id);
              const color = colors[commit.type] || colors.chore;
              const dimmed = filter !== 'all' && commit.type !== filter;
              return (
                <div key={commit.id}
                  style={{
                    position: 'absolute', left: `${x}px`,
                    top: isStacked ? `${y}px` : '-60px',
                    transition: `top 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${(row * 0.02 + col * 0.008)}s, opacity 0.3s ease`,
                    opacity: dimmed ? 0.12 : (isStacked ? 1 : 0),
                    cursor: commit.url ? 'pointer' : 'default',
                    zIndex: row,
                  }}
                  onClick={() => { if (commit.url) window.open(commit.url, '_blank'); }}
                  onMouseEnter={(e) => {
                    const rect = gardenRef.current?.getBoundingClientRect();
                    setTooltip({ show: true, x: e.clientX - (rect?.left || 0), y: e.clientY - (rect?.top || 0) - 55, text: commit.message, date: commit.date, type: commit.type, url: commit.url });
                  }}
                  onMouseMove={(e) => {
                    const rect = gardenRef.current?.getBoundingClientRect();
                    setTooltip(prev => ({ ...prev, x: e.clientX - (rect?.left || 0), y: e.clientY - (rect?.top || 0) - 55 }));
                  }}
                  onMouseLeave={() => setTooltip(prev => ({ ...prev, show: false }))}
                >
                  <EnergyCan color={color} />
                </div>
              );
            })}

            {/* Tooltip */}
            {tooltip.show && (
              <div style={{
                position: 'absolute', left: `${tooltip.x}px`, top: `${tooltip.y}px`,
                transform: 'translateX(-50%)', background: 'rgba(10,15,13,0.95)',
                border: `1px solid ${(colors[tooltip.type] || '#636E72')}44`,
                borderRadius: '8px', padding: '8px 14px', pointerEvents: 'none', zIndex: 200,
                backdropFilter: 'blur(8px)', maxWidth: '300px', animation: 'fadeIn 0.2s ease',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: colors[tooltip.type] || '#636E72' }} />
                  <span style={{ fontSize: '10px', color: colors[tooltip.type] || '#636E72', letterSpacing: '0.1em' }}>{typeLabels[tooltip.type] || 'その他'}</span>
                  <span style={{ fontSize: '10px', color: '#3D5C4A' }}>{tooltip.date}</span>
                </div>
                <p style={{ fontSize: '12px', color: '#C8D6CF', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tooltip.text}</p>
                {tooltip.url && <p style={{ fontSize: '9px', color: '#3D5C4A', marginTop: '4px' }}>クリックでGitHubへ →</p>}
              </div>
            )}

            {/* Counter */}
            <div style={{ position: 'absolute', top: '12px', right: '16px', display: 'flex', alignItems: 'baseline', gap: '4px' }}>
              <span style={{ fontSize: '28px', fontWeight: 200, color: theme.accent, fontFamily: '"SF Mono","Fira Code",monospace' }}>
                {stacked.size}
              </span>
              <span style={{ fontSize: '11px', color: theme.muted, letterSpacing: '0.05em' }}>/ {commits.length} cans</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Stats row */}
        <ScrollReveal delay={0.2}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '8px', marginTop: '16px' }}>
            {Object.entries(colors).map(([type, color]) => (
              typeCounts[type] ? (
                <div key={type} style={{
                  padding: '10px 12px', borderRadius: '6px',
                  background: filter === type ? `${color}08` : 'rgba(110,231,160,0.02)',
                  border: `1px solid ${filter === type ? `${color}22` : theme.border}`,
                  textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                }} onClick={() => setFilter(filter === type ? 'all' : type)}>
                  <EnergyCan color={color} small />
                  <p style={{ fontSize: '14px', fontWeight: 300, color, marginBottom: '0' }}>{typeCounts[type]}</p>
                  <p style={{ fontSize: '9px', letterSpacing: '0.1em', color: theme.muted }}>{typeLabels[type]}</p>
                </div>
              ) : null
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
