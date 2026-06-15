/**
 * Mirrors the Laravel render-time string substitution from welcome.blade.php
 * (and many other blade files):
 *
 *   str_replace(
 *     ['date(\'Y\')', 'date(\'y\', strtotime(\'+1 year\'))', 'date(\'Y\', strtotime(\'-2 year\'))'],
 *     [date('Y'),     date('y', strtotime('+1 year')),     date('Y', strtotime('-2 year'))],
 *     $detail->description
 *   )
 *
 * CMS authors embed these literal strings in their HTML so headings like
 * "MBBS Fees Structure 2026-27" get the current year injected at render time
 * rather than being baked into the saved content.
 */
export function replaceDateTokens(html: string): string {
  const now = new Date()
  const Y = String(now.getFullYear())                      // e.g. "2026"
  const yNext = String((now.getFullYear() + 1) % 100).padStart(2, '0') // e.g. "27"
  const YPast = String(now.getFullYear() - 2)              // e.g. "2024"

  return html
    .replace(/date\('Y'\)-date\('y', strtotime\('\+1 year'\)\)/g, `${Y}-${yNext}`)
    .replace(/date\('Y'\)/g, Y)
    .replace(/date\('y', strtotime\('\+1 year'\)\)/g, yNext)
    .replace(/date\('Y', strtotime\('-2 year'\)\)/g, YPast)
}
