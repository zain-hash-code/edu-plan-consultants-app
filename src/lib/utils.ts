import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Utility for merging Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Slugify a string: "MBBS Abroad" → "MBBS-Abroad" */
export function slugify(str: string): string {
  return str.replace(/\s+/g, '-')
}

/** Deslugify: "MBBS-Abroad" → "MBBS Abroad" */
export function deslugify(slug: string): string {
  return slug.replace(/-/g, ' ')
}

/** Truncate text to n characters with ellipsis */
export function truncate(text: string, n: number): string {
  return text.length > n ? `${text.slice(0, n)}...` : text
}

/** Build a storage URL for Laravel-uploaded files.
 *  - Absolute paths ("/images/...") are returned as-is (used by mock data).
 *  - Relative paths are prefixed with NEXT_PUBLIC_STORAGE_URL (real API data).
 *
 *  TODO: When API is live, all paths come from DB as relative — remove the
 *        absolute-path passthrough once mock data is replaced.
 */
export function storageUrl(path: string): string {
  if (!path) return ''
  if (path.startsWith('/') || path.startsWith('http')) return path
  const base =
    process.env.NEXT_PUBLIC_STORAGE_URL ?? 'http://localhost:8088/storage/app/public'
  return `${base}/${path}`
}
