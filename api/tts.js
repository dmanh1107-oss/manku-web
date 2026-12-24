// Chia văn bản dài thành các đoạn <= maxLen ký tự theo dấu câu/khoảng trắng
function splitTextIntoChunks(text, maxLen = 180) {
  const chunks = [];
  let remaining = text.trim();

  while (remaining.length > maxLen) {
    let splitIdx = -1;
    // Ưu tiên cắt ở dấu câu gần cuối đoạn nhất
    for (const sep of ['. ', ', ', '; ', ' / ', ' ']) {
      const idx = remaining.lastIndexOf(sep, maxLen);
      if (idx > maxLen * 0.4) {
        splitIdx = idx + sep.length;
        break;
      }
    }
    if (splitIdx === -1) splitIdx = maxLen;
    chunks.push(remaining.slice(0, splitIdx).trim());
    remaining = remaining.slice(splitIdx).trim();
  }

  if (remaining) chunks.push(remaining);
  return chunks;
}

export default async function handler(req, res) {
  try {
    const q = (req.query && req.query.q) || '';
    const tl = (req.query && req.query.tl) || 'vi';
    const text = String(q).trim();

    if (!text) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Missing text query' }));
      return;
    }

    const lang = tl === 'ko' ? 'ko' : 'vi';
    const chunks = splitTextIntoChunks(text, 180);
    const buffers = [];
    let totalLength = 0;

    for (const chunk of chunks) {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunk)}&tl=${lang}&client=tw-ob`;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Referer': 'https://translate.google.com/'
        }
      });

      if (!response.ok) {
        res.statusCode = response.status;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Upstream TTS blocked', status: response.status }));
        return;
      }

      const part = new Uint8Array(await response.arrayBuffer());
      buffers.push(part);
      totalLength += part.length;
    }

    // Ghép tất cả các đoạn MP3 thành 1 luồng audio duy nhất
    const combined = new Uint8Array(totalLength);
    let offset = 0;
    for (const part of buffers) {
      combined.set(part, offset);
      offset += part.length;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end(combined);
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'TTS proxy failed' }));
  }
}
