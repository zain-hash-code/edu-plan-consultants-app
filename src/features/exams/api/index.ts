import { apiGet } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import type { ScholarshipExam, HomeExamList } from '../types'

interface RawExam {
  id: number
  title: string
  slug: string
  frontend_url: string
  short_description: string | null
  banner_image: string | null
  mobile_banner_image: string | null
  registration_open: boolean
  exam_open: boolean
  registration_start_at: string | null
  registration_end_at: string | null
  exam_start_at: string | null
  exam_end_at: string | null
  duration_minutes: number | null
  total_marks: number | null
  passing_marks: number | null
  result_mode: string | null
}

interface RawResponse {
  current: RawExam[]
  upcoming: RawExam[]
}

function mapExam(e: RawExam): ScholarshipExam {
  return {
    ...e,
    banner_image: e.banner_image ? fixApiImageUrl(e.banner_image) : null,
    mobile_banner_image: e.mobile_banner_image ? fixApiImageUrl(e.mobile_banner_image) : null,
  }
}

export async function getHomeExams(): Promise<HomeExamList> {
  const data = await apiGet<RawResponse>('/home-scholarship-exams-list')
  return {
    current: (data.current ?? []).map(mapExam),
    upcoming: (data.upcoming ?? []).map(mapExam),
  }
}
