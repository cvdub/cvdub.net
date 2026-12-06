// cvdub.net/christmas → the Christmas card address form running on frame (Tailscale Funnel).
const ORIGIN = 'https://frame.tailc9be01.ts.net';

export async function onRequest({ request }) {
  const url = new URL(request.url);
  // Trailing slash so the form's relative "submit" posts to /christmas/submit.
  if (url.pathname === '/christmas') return Response.redirect(`${url.origin}/christmas/${url.search}`, 301);

  const headers = new Headers();
  for (const h of ['accept', 'accept-language', 'content-type', 'user-agent']) {
    const v = request.headers.get(h);
    if (v) headers.set(h, v);
  }
  headers.set('x-client-ip', request.headers.get('cf-connecting-ip') || '');

  const init = { method: request.method, headers, redirect: 'manual' };
  if (!['GET', 'HEAD'].includes(request.method)) init.body = await request.arrayBuffer();

  try {
    const res = await fetch(ORIGIN + url.pathname.slice('/christmas'.length) + url.search, init);
    return new Response(res.body, { status: res.status, headers: res.headers });
  } catch {
    return new Response('The Christmas card form is napping right now. Please try again in a little while.', {
      status: 502,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }
}
