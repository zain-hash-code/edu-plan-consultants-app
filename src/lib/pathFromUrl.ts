/**
 * The EPC API returns several "canonical URL" fields (`frontend_url`) as full
 * absolute URLs hardcoded to its own production domain, e.g.
 * "https://eduplanconsultants.com/neet-ug-2026". Using that directly as a
 * link href means navigation always jumps to that one hardcoded domain,
 * regardless of which host is actually serving the app (localhost, a Netlify
 * preview, a different production domain, ...).
 *
 * Stripping it down to just the path makes the link relative, so the browser
 * resolves it against whatever domain is currently serving the page.
 */
export function pathFromUrl(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    const { pathname, search, hash } = new URL(url)
    const trimmed = pathname.replace(/\/+$/, '') || '/'
    return `${trimmed}${search}${hash}`
  } catch {
    // Already a relative path (or unparseable) — use as-is.
    return url
  }
}
