const REPO = process.env.GITHUB_REPO || 'MotsimAslam/motsim-portfolio';
const PATH = process.env.GITHUB_CONTENT_PATH || 'content/portfolio.json';
const API = `https://api.github.com/repos/${REPO}/contents/${PATH}`;

const json = (res, status, body) => {
  res.status(status).setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
};

const clean = (value) => {
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)]));
  return typeof value === 'string' ? value.slice(0, 20000) : value;
};

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const response = await fetch(`https://raw.githubusercontent.com/${REPO}/main/${PATH}?t=${Date.now()}`);
      if (!response.ok) throw new Error('Content file is not available yet');
      return json(res, 200, await response.json());
    } catch (error) {
      return json(res, 200, { experiences: [], publications: [], projects: [], certificates: [] });
    }
  }

  if (req.method !== 'PUT') return json(res, 405, { error: 'Method not allowed' });
  if (!process.env.GITHUB_TOKEN) return json(res, 503, { error: 'GITHUB_TOKEN is not configured in Vercel' });
  if (req.headers['x-admin-key'] !== (process.env.ADMIN_API_KEY || '')) return json(res, 401, { error: 'Unauthorized' });

  try {
    const incoming = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const content = clean({
      experiences: Array.isArray(incoming?.experiences) ? incoming.experiences : [],
      publications: Array.isArray(incoming?.publications) ? incoming.publications : [],
      projects: Array.isArray(incoming?.projects) ? incoming.projects : [],
      certificates: Array.isArray(incoming?.certificates) ? incoming.certificates : []
    });
    const headers = { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'motsim-portfolio-cms' };
    const current = await fetch(API, { headers });
    const currentData = current.ok ? await current.json() : {};
    const update = await fetch(API, {
      method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Update portfolio content from admin panel', content: Buffer.from(JSON.stringify(content, null, 2)).toString('base64'), sha: currentData.sha })
    });
    if (!update.ok) throw new Error(await update.text());
    return json(res, 200, { ok: true, content });
  } catch (error) {
    return json(res, 500, { error: error.message || 'Could not publish content' });
  }
}
