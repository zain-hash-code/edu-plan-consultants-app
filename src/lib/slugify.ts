/**
 * Slugify a name the same way the API (Laravel `Str::slug`) does:
 * lowercase, strip accents, non-alphanumerics -> single hyphen, trimmed.
 *
 *   "MBBS In Uzbekistan"           -> "mbbs-in-uzbekistan"
 *   "Asia International University" -> "asia-international-university"
 *   "Vijaynagar IMS Bellary, Kar"  -> "vijaynagar-ims-bellary-kar"
 */
export function slugify(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // strip accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // non-alphanumerics -> hyphen
    .replace(/^-+|-+$/g, '') // trim leading/trailing hyphens
}
