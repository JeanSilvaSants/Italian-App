// Vercel serverless function: GET /api/tts?q=<Italian text> -> MP3.
// Used when the device has no Italian speech voice (e.g. Android WebView in the Median APK).
module.exports = async (req, res) => {
  const q = String((req.query && req.query.q) || '').trim().slice(0, 200);
  if (!q) {
    res.statusCode = 400;
    return res.end('missing q');
  }
  const url = 'https://translate.google.com/translate_tts?ie=UTF-8&tl=it&client=tw-ob&q=' + encodeURIComponent(q);
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!r.ok) throw new Error('upstream ' + r.status);
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    // Cache on Vercel's CDN so each phrase is fetched from Google only once.
    res.setHeader('Cache-Control', 'public, max-age=604800, s-maxage=31536000');
    res.end(buf);
  } catch (e) {
    res.statusCode = 502;
    res.end('tts failed');
  }
};
