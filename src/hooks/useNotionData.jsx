import { useState, useEffect } from 'react';

export function useNotionData() {
  const [data, setData] = useState({ illustrations: null, handmade: null, projects: null, comingSoon: null });
  const [source, setSource] = useState('fallback');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/notion?db=all');
        if (!res.ok) throw new Error(`API ${res.status}`);
        const json = await res.json();
        if (cancelled) return;
        setData({
          illustrations: json.illustrations?.length ? json.illustrations : null,
          handmade: json.handmade?.length ? json.handmade : null,
          projects: json.projects?.length ? json.projects : null,
          comingSoon: json.comingsoon?.length ? json.comingsoon : null,
        });
        setSource('notion');
      } catch { if (!cancelled) setSource('fallback'); }
      finally { if (!cancelled) setLoading(false); }
    })();
    return () => { cancelled = true; };
  }, []);
  return { ...data, source, loading };
}
