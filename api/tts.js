export default async function handler(req, res) {
const { q = '', tl = 'vi' } = req.query;
const text = String(q).trim().slice(0, 180);

if (!text) {
res.status(400).json({ error: 'Missing text query' });
return;
}

const lang = tl === 'ko' ? 'ko' : 'vi';
const url = https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${lang}&client=tw-ob;

try {
const response = await fetch(url, {
headers: {
'User-Agent': 'Mozilla/5.0',
'Referer': 'https://translate.google.com/'
}
});

if (!response.ok) {
  res.status(response.status).json({ error: 'Upstream TTS blocked' });
  return;
}

const arrayBuffer = await response.arrayBuffer();
res.setHeader('Content-Type', 'audio/mpeg');
res.setHeader('Cache-Control', 'public, max-age=86400');
res.status(200).send(Buffer.from(arrayBuffer));


} catch (err) {
res.status(500).json({ error: 'TTS proxy failed' });
}
}
