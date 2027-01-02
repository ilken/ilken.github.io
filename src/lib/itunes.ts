// &v=1 busts Apple CDN's per-URL ACAO cache that can get poisoned by non-production origins.
const LOOKUP_URL = 'https://itunes.apple.com/lookup?v=1'

interface LookupResponse {
  results: { previewUrl?: string }[]
}

export async function lookupPreviewUrl(trackId: number): Promise<string> {
  const res = await fetch(`${LOOKUP_URL}&id=${trackId}`)
  if (!res.ok) throw new Error(`iTunes lookup failed for track ${trackId}: ${res.status}`)
  const data: LookupResponse = await res.json()
  const previewUrl = data.results[0]?.previewUrl
  if (!previewUrl) throw new Error(`iTunes has no preview for track ${trackId}`)
  return previewUrl
}
