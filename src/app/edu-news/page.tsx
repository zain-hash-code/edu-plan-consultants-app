import type { Metadata } from 'next'
import { BlogCategoryList } from '@/features/studentcorner/components/BlogCategoryList'

export const metadata: Metadata = {
  title: 'Latest MBBS Admission News & Updates | EDU NEWS - Edu Plan Consultants',
  description: 'Education News India: Check Latest news on Exam Result, Jobs Notification, Board result, GMAT, Entrance Exams and Admissions.',
}

export default function EduNewsPage() {
  return <BlogCategoryList category="edu-news" title="Edu News" pageBg="/images/innerbanner10.jpg" />
}
