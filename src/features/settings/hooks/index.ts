import { STATIC_SETTINGS, type GeneralSettings } from '../api'

/** Returns static site settings — no API call, no loading state. */
export function useSettings() {
  return { data: STATIC_SETTINGS, isLoading: false, isError: false }
}

export type { GeneralSettings }
