export interface ScholarshipExam {
  id: number
  title: string
  slug: string
  frontend_url: string
  short_description: string | null
  image: string | null
  registration_open: boolean | number
  exam_open: boolean | number
  registration_start_at: string | null
  registration_end_at: string | null
  exam_start_at: string | null
  exam_end_at: string | null
}

export type ExamStatus = 'Open' | 'Upcoming' | 'Closed'

export function examStatus(exam: ScholarshipExam): ExamStatus {
  const now = new Date()
  const regOpen = Boolean(exam.registration_open)
  const examOpen = Boolean(exam.exam_open)

  if (regOpen || examOpen) return 'Open'

  const regStart = exam.registration_start_at ? new Date(exam.registration_start_at) : null
  if (regStart && regStart > now) return 'Upcoming'

  return 'Closed'
}
