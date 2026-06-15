import { apiGet } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import type {
  HomeUniversity,
  HomeUniversitiesData,
  HomeCourse,
  HomeCourseStream,
  HomeCoursesData,
  ClientFeedback,
  VisaSuccessStory,
  HomePhoto,
} from '../types'

/** GET /home-universities — { success, status, message, data: {...} } envelope. */
export async function getHomeUniversities(): Promise<HomeUniversitiesData> {
  const data = await apiGet<HomeUniversitiesData>('/home-universities')
  const fixUni = (u: HomeUniversity & { unishortdescription?: string }): HomeUniversity => ({
    id: u.id,
    title: u.title,
    picture: u.picture ? fixApiImageUrl(u.picture) : null,
    country: u.country,
    description: u.unishortdescription ?? u.description ?? null,
  })
  return {
    featured_universities: data.featured_universities.map(fixUni),
    countries: data.countries.map((c) => ({
      ...c,
      universities: c.universities.map(fixUni),
    })),
  }
}

/** GET /home-courses — { success, status, message, data: {...} } envelope. */
export async function getHomeCourses(): Promise<HomeCoursesData> {
  const data = await apiGet<HomeCoursesData>('/home-courses')
  const courseStreamMap = new Map<number, string>()
  for (const stream of data.streams) {
    for (const course of stream.courses) {
      courseStreamMap.set(course.id, stream.name)
    }
  }
  const fixCourse = (c: HomeCourse, streamName?: string): HomeCourse => ({
    id: c.id,
    title: c.title,
    picture: c.picture ? fixApiImageUrl(c.picture) : null,
    streamName: streamName ?? courseStreamMap.get(c.id),
  })
  return {
    featured_courses: data.featured_courses.map((c) => fixCourse(c)),
    streams: data.streams.map((s: HomeCourseStream) => ({
      ...s,
      courses: s.courses.map((c) => fixCourse(c, s.name)),
    })),
  }
}

interface ApiClientFeedback {
  id: number
  name: string
  message_excerpt: string
  image: string | null
}

/** GET /clientfeedback — { ..., data: { items: [...] } } envelope. */
export async function getFeedback(): Promise<ClientFeedback[]> {
  const data = await apiGet<{ items: ApiClientFeedback[] }>('/clientfeedback')
  return (data.items ?? []).map((f) => ({
    id: f.id,
    title: f.name,
    picture: f.image ? fixApiImageUrl(f.image) : '',
    description: f.message_excerpt,
  }))
}

interface ApiSuccessStory {
  id: number
  country: string
  orientation: 'landscape' | 'portrait'
  visa_copy: string | null
}

/** GET /success-stories — { ..., data: { items: [...] } } envelope. */
export async function getVisaSuccessStories(): Promise<VisaSuccessStory[]> {
  const data = await apiGet<{ items: ApiSuccessStory[] }>('/success-stories')
  return (data.items ?? []).map((s) => ({
    id: s.id,
    country: s.country,
    orientation: s.orientation,
    visaCopy: s.visa_copy ? fixApiImageUrl(s.visa_copy) : '',
  }))
}

interface ApiHomePhoto {
  id: number
  image_path: string | null
  photo_title: string | null
}

/** GET /home-photo-gallery — { success, status, message, data: [...] } envelope. */
export async function getHomePhotoGallery(): Promise<HomePhoto[]> {
  const data = await apiGet<ApiHomePhoto[]>('/home-photo-gallery')
  return (data ?? []).map((p) => ({
    id: p.id,
    picture: p.image_path ? fixApiImageUrl(p.image_path) : '',
    title: p.photo_title ?? '',
  }))
}

/** Submit an enquiry form */
export async function submitEnquiry(_data: {
  name: string
  email: string
  phone: string
  course: string
  type: string
}): Promise<{ success: boolean; message: string }> {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return { success: true, message: 'Enquiry submitted successfully!' }
}

/** Submit a feedback form */
export async function submitFeedback(_data: {
  name: string
  email: string
  message: string
}): Promise<{ success: boolean; message: string }> {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return { success: true, message: 'Feedback submitted successfully!' }
}
