'use client'

import { useQuery } from '@tanstack/react-query'
import { getCountryCodes, FALLBACK_COUNTRY_CODES, type CountryCode } from '@/lib/country-codes-api'

export function useCountryCodes() {
  return useQuery<CountryCode[]>({
    queryKey: ['country-codes'],
    queryFn: async () => {
      try {
        const list = await getCountryCodes()
        return list.length ? list : FALLBACK_COUNTRY_CODES
      } catch {
        return FALLBACK_COUNTRY_CODES
      }
    },
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 1,
    placeholderData: FALLBACK_COUNTRY_CODES,
  })
}
