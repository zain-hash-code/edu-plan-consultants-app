import type { Metadata } from 'next'
import { CoursesList } from '@/features/courses/components/CoursesList'

export const metadata: Metadata = {
  title: 'Courses - Edu Plan Consultants',
  description:
    'Explore all courses offered through Edu Plan Consultants across Medical, Engineering, Management, Science, Arts, Commerce, Paramedical, Vocational and more.',
}

export default function CoursesPage() {
  return <CoursesList />
}
