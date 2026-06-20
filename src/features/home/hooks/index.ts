import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/lib/query-keys'
import {
  getHomeUniversities,
  getHomeCourses,
  getHomePhotoGallery,
  getFeedback,
  getVisaSuccessStories,
  getTopUniversityLogos,
} from '../services'

export function useHomeUniversities() {
  return useQuery({
    queryKey: [...queryKeys.home.all, 'home-universities'] as const,
    queryFn: getHomeUniversities,
    staleTime: 5 * 60 * 1000,
  })
}

export function useHomeCourses() {
  return useQuery({
    queryKey: [...queryKeys.home.all, 'home-courses'] as const,
    queryFn: getHomeCourses,
    staleTime: 5 * 60 * 1000,
  })
}

export function useHomePhotoGallery() {
  return useQuery({
    queryKey: [...queryKeys.home.all, 'home-photo-gallery'] as const,
    queryFn: getHomePhotoGallery,
    staleTime: 5 * 60 * 1000,
  })
}

export function useFeedback() {
  return useQuery({
    queryKey: queryKeys.home.feedback(),
    queryFn: getFeedback,
  })
}

export function useVisaSuccessStories() {
  return useQuery({
    queryKey: [...queryKeys.home.all, 'visa-stories'] as const,
    queryFn: getVisaSuccessStories,
  })
}

export function useTopUniversityLogos() {
  return useQuery({
    queryKey: queryKeys.topUniversities.logos(),
    queryFn: getTopUniversityLogos,
    staleTime: 10 * 60 * 1000,
  })
}
