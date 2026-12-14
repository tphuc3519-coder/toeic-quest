/**
 * Zero-dependency YouTube Search endpoint (works natively as a Vercel Serverless
 * Function at `/api/youtube-search?q=...` AND via Vite dev middleware locally).
 */

export async function searchYouTubeVideos(rawQuery, limit = 6) {
  const query = String(rawQuery || '').trim();
  if (!query) return [];

  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });

  if (!res.ok) {
    throw new Error(`YouTube search HTTP ${res.status}`);
  }

  const html = await res.text();
  const markers = ['var ytInitialData = ', 'window["ytInitialData"] = '];
  let jsonStr = null;

  for (const marker of markers) {
    const idx = html.indexOf(marker);
    if (idx !== -1) {
      const start = idx + marker.length;
      const end = html.indexOf(';</script>', start);
      if (end !== -1) {
        jsonStr = html.slice(start, end);
        break;
      }
    }
  }

  if (!jsonStr) return [];

  const data = JSON.parse(jsonStr);
  const sections =
    data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer
      ?.contents || [];

  const results = [];
  const seen = new Set();

  for (const section of sections) {
    const contents = section?.itemSectionRenderer?.contents || [];
    for (const entry of contents) {
      const v = entry?.videoRenderer;
      if (!v || !v.videoId || seen.has(v.videoId)) continue;
      if (!/^[a-zA-Z0-9_-]{11}$/.test(v.videoId)) continue;

      const duration = v.lengthText?.simpleText || '';
      // Skip live streams without duration when searching songs
      if (!duration) continue;

      const title = (v.title?.runs || []).map((r) => r.text).join('').trim();
      const channel = (v.ownerText?.runs || []).map((r) => r.text).join('').trim();
      const thumbs = v.thumbnail?.thumbnails || [];
      const thumbnail =
        thumbs[thumbs.length - 1]?.url ||
        `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`;

      seen.add(v.videoId);
      results.push({
        videoId: v.videoId,
        title: title || 'YouTube Video',
        channel: channel || 'YouTube',
        duration,
        thumbnail,
      });

      if (results.length >= limit) return results;
    }
  }

  return results;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url || '/', 'http://localhost');
  const q = parsedUrl.searchParams.get('q') || '';
  const limit = Math.min(8, Math.max(1, Number(parsedUrl.searchParams.get('limit')) || 6));

  if (!q.trim()) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'Missing query parameter q', results: [] }));
    return;
  }

  try {
    const results = await searchYouTubeVideos(q, limit);
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.statusCode = 200;
    res.end(JSON.stringify({ query: q.trim(), results }));
  } catch (err) {
    res.statusCode = 502;
    res.end(
      JSON.stringify({
        error: err instanceof Error ? err.message : 'YouTube search failed',
        results: [],
      })
    );
  }
}
