import { apiGet } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import type { ScholarshipExam } from '../types'

interface ApiExamListData {
  items: ScholarshipExam[]
}

export async function getScholarshipExams(): Promise<ScholarshipExam[]> {
  const data = await apiGet<ApiExamListData>('/scholarship-exams')
  return (data.items ?? []).map((e) => ({
    ...e,
    image: e.image ? fixApiImageUrl(e.image) : null,
  }))
}
