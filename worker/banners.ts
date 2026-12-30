import { units } from '../src/lib/banner-units.ts';

// Deploy with npx wrangler deploy --config wrangler.banners.json.
// Only serve fixed publisher tags. Never interpolate request data into HTML.
export default {
  fetch(request: Request) {
    const { pathname } = new URL(request.url);
    const unit = Object.values(units).find(u => pathname === '/' + u.key);
    if (!unit || request.method !== 'GET') return new Response(null, { status: 404 });
    const { key, width, height } = unit;
    const options = JSON.stringify({ key, format: 'iframe', height, width, params: {} });
    return new Response(`<!doctype html><html><head><meta charset="utf-8">
      <title>Advertisement</title></head><body style="margin:0;overflow:hidden">
      <script>window.atOptions = ${options};</script>
      <script src="https://bauval.org/22/${key}"></script></body></html>`, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Security-Policy': "frame-ancestors https://bartrivianow.com https://www.bartrivianow.com",
        'Referrer-Policy': 'origin',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  },
};
