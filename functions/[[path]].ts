/** Subpath → the app's *.pages.dev host; taken names got a random suffix from Cloudflare. */
const APPS: Record<string, string> = {
  'boulevard-dex': 'boulevard-dex',
  'minechester-reborn': 'minechester-reborn',
  GameOfColours: 'gameofcolours',
  'pr-pocket': 'pr-pocket',
  'wc26-sweepstake': 'wc26-sweepstake-9ak',
  'f1-calendar': 'f1-calendar-8kn',
  plai: 'plai-93p',
  'small-world-explorers': 'small-world-explorers',
  'beach-chess': 'beach-chess',
}

interface Context {
  request: Request
  next: () => Promise<Response>
}

export async function onRequest({ request, next }: Context): Promise<Response> {
  const url = new URL(request.url)
  const host = APPS[url.pathname.split('/')[1]]
  if (!host) return next()

  const upstream = new URL(url)
  upstream.hostname = `${host}.pages.dev`
  const response = await fetch(new Request(upstream, request), { redirect: 'manual' })

  const location = response.headers.get('location')
  if (!location) return response
  const proxied = new Response(response.body, response)
  proxied.headers.set('location', location.replace(upstream.origin, url.origin))
  return proxied
}
