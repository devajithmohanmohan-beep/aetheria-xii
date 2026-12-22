// Proxy official ISC PDFs with CORS headers so the in-page viewer can render them.
export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const target = url.searchParams.get('url') ?? '';

  if (!target.startsWith('https://cisce.org/') || !target.toLowerCase().endsWith('.pdf')) {
    return new Response('Invalid target', { status: 400 });
  }

  if (context.request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Access-Control-Allow-Headers': '*',
      },
    });
  }

  const upstream = await fetch(target, {
    headers: { 'User-Agent': 'AetheriaXII/1.0' },
  });

  const headers = new Headers(upstream.headers);
  headers.set('Access-Control-Allow-Origin', '*');
  headers.set('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  headers.delete('x-frame-options');
  headers.delete('content-security-policy');

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers,
  });
};
