export interface ScholarshipExam {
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

export interface HomeExamList {
  current: ScholarshipExam[]
  upcoming: ScholarshipExam[]
}

export type ExamStatus = 'Open' | 'Upcoming' | 'Closed'

export function examStatus(exam: ScholarshipExam): ExamStatus {
  if (exam.registration_open || exam.exam_open) return 'Open'
  const regStart = exam.registration_start_at ? new Date(exam.registration_start_at) : null
  if (regStart && regStart > new Date()) return 'Upcoming'
  return 'Closed'
}
