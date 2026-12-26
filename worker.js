// M Trade View data proxy (Cloudflare Worker)
export default {
  async fetch(request) {
    const cors = { 'Access-Control-Allow-Origin': '*' };
    const target = new URL(request.url).searchParams.get('url') || '';
    if (!target.startsWith('https://query1.finance.yahoo.com/v8/finance/chart/')) {
      return new Response('Proxy is working', { headers: cors });
    }
    const r = await fetch(target, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    return new Response(r.body, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
