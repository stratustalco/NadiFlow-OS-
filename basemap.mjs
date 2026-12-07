// Only public map coordinates are sent upstream. Reports are rendered in the browser.
const styles = new Map([
  ['hybrid', 'satellite-streets-v12'],
  ['satellite', 'satellite-v9'],
  ['dark', 'dark-v11'],
]);

export function mapPath(params) {
  if (params.get('kind') === 'national') {
    // Keep this camera in sync with network-map.js.
    return 'dark-v11/static/82.5,23,3.05,0/960x420@2x';
  }
  const style = styles.get(params.get('kind'));
  if (!style) return null;
  const coords = ['z', 'x', 'y'].map(key => params.get(key));
  if (!coords.every(value => /^\d{1,6}$/.test(value ?? ''))) return null;
  const [z, x, y] = coords.map(Number);
  if (z > 18 || x >= 2 ** z || y >= 2 ** z) return null;
  return style + '/tiles/256/' + [z, x, y].join('/');
}

export default async function basemap(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.writeHead(405).end();
    return;
  }
  const params = new URL(req.url, 'http://localhost').searchParams;
  const token = process.env.MAPBOX_PUBLIC_TOKEN;
  if (params.get('kind') === 'config') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({enabled: Boolean(token)}));
    return;
  }
  const path = mapPath(params);
  if (!path || !token) {
    res.writeHead(path ? 503 : 400).end('Map unavailable');
    return;
  }
  const upstream = new URL('https://api.mapbox.com/styles/v1/mapbox/' + path);
  upstream.searchParams.set('access_token', token);
  if (params.get('kind') === 'national') {
    // Both credits and logo are fixed to the viewport when zooming.
    upstream.searchParams.set('logo', 'false');
    upstream.searchParams.set('attribution', 'false');
  }
  try {
    const image = await fetch(upstream, { signal: AbortSignal.timeout(7000), redirect: 'error' });
    const type = image.headers.get('content-type');
    if (!image.ok || !/^image\/(png|jpeg|webp)\b/.test(type || '')) throw Error();
    const data = Buffer.from(await image.arrayBuffer());
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', image.headers.get('cache-control') || 'private, max-age=300');
    res.end(data);
  } catch {
    res.writeHead(502).end('Map provider unavailable');
  }
}
