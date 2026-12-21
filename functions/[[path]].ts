interface App {
  /** The app's *.pages.dev host; taken names got a random suffix from Cloudflare. */
  host: string
  /** Where the app lived before, used until its Cloudflare deploy exists. */
  fallback: string
}

const GITHUB_PAGES = 'https://ilken.github.io'

const APPS: Record<string, App> = {
  'boulevard-dex': { host: 'boulevard-dex', fallback: `${GITHUB_PAGES}/boulevard-dex` },
  'minechester-reborn': {
    host: 'minechester-reborn',
    fallback: `${GITHUB_PAGES}/minechester-reborn`,
  },
  GameOfColours: { host: 'gameofcolours', fallback: `${GITHUB_PAGES}/GameOfColours` },
  'pr-pocket': { host: 'pr-pocket', fallback: `${GITHUB_PAGES}/pr-pocket` },
  'wc26-sweepstake': { host: 'wc26-sweepstake-9ak', fallback: `${GITHUB_PAGES}/wc26-sweepstake` },
  'f1-calendar': { host: 'f1-calendar-8kn', fallback: 'https://f1-calendar-one.vercel.app' },
  plai: { host: 'plai-93p', fallback: 'https://plai-orcin.vercel.app' },
}

interface Context {
  request: Request
  next: () => Promise<Response>
}

export async function onRequest({ request, next }: Context): Promise<Response> {
  const url = new URL(request.url)
  const prefix = url.pathname.split('/')[1]
  const app = APPS[prefix]
  if (!app) return next()

  const upstream = new URL(url)
  upstream.hostname = `${app.host}.pages.dev`
  const response = await fetch(new Request(upstream, request), { redirect: 'manual' })

  if (response.status === 404 || response.status >= 500) {
    const rest = url.pathname.slice(prefix.length + 1)
    return Response.redirect(`${app.fallback}${rest}${url.search}`, 302)
  }

  const location = response.headers.get('location')
  if (!location) return response
  const proxied = new Response(response.body, response)
  proxied.headers.set('location', location.replace(upstream.origin, url.origin))
  return proxied
}
