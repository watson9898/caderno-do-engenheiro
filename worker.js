// ===== Cloudflare Worker: serve ./web e o endpoint /api/tutor (Gemini) =====
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/tutor') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
          }
        });
      }
      if (request.method !== 'POST') {
        return new Response('Method Not Allowed', { status: 405 });
      }
      if (!env.GEMINI_API_KEY) {
        return Response.json({ error: 'no_api_key' }, { status: 503, headers: { 'Access-Control-Allow-Origin': '*' } });
      }
      try {
        const { message, system } = await request.json();
        const r = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: String(system || '') }] },
              contents: [{ role: 'user', parts: [{ text: String(message || '') }] }],
              generationConfig: { temperature: 0.5, maxOutputTokens: 600 }
            })
          }
        );
        if (!r.ok) {
          return Response.json({ error: 'upstream_error' }, { status: 502, headers: { 'Access-Control-Allow-Origin': '*' } });
        }
        const data = await r.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        return Response.json({ reply }, { headers: { 'Access-Control-Allow-Origin': '*' } });
      } catch (e) {
        return Response.json({ error: 'bad_request' }, { status: 400, headers: { 'Access-Control-Allow-Origin': '*' } });
      }
    }
    return env.ASSETS.fetch(request);
  }
};
