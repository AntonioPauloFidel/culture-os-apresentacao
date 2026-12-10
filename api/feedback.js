export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return res.status(501).json({
      configured: false,
      error: 'GITHUB_TOKEN não configurado na Vercel; usando fallback via GitHub Issues.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const author = String(body.author || 'Anônimo').trim().slice(0, 60);
    const slide = String(body.slide || 'Geral').trim().slice(0, 120);
    const category = String(body.category || 'Melhoria').trim().slice(0, 40);
    const message = String(body.message || '').trim().slice(0, 2000);

    if (message.length < 3) {
      return res.status(400).json({ error: 'Escreva uma sugestão com pelo menos 3 caracteres.' });
    }

    const title = `[${slide}] ${category} — ${author}`.slice(0, 180);
    const issueBody = [
      `**Autor:** ${author}`,
      `**Slide:** ${slide}`,
      `**Categoria:** ${category}`,
      `**Origem:** Apresentação Web (Vercel)`,
      '',
      '### Melhoria solicitada',
      message
    ].join('\n');

    const repo = process.env.GITHUB_REPO || 'AntonioPauloFidel/culture-os-apresentacao';
    const ghRes = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'User-Agent': 'culture-os-apresentacao-vercel'
      },
      body: JSON.stringify({
        title,
        body: issueBody,
        labels: ['feedback']
      })
    });

    if (!ghRes.ok) {
      const errText = await ghRes.text();
      return res.status(502).json({ error: 'Falha ao gravar no GitHub.', detail: errText.slice(0, 200) });
    }

    const created = await ghRes.json();
    return res.status(201).json({
      ok: true,
      number: created.number,
      url: created.html_url
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro interno ao processar sugestão.' });
  }
}
