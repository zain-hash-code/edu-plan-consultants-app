import type { Metadata } from 'next'
import { ScholarshipsList } from '@/features/studentcorner/components/ScholarshipsList'

export const metadata: Metadata = {
  title: 'Scholarships - Edu Plan Consultants',
  description: 'Explore the latest scholarship opportunities for students.',
}

export default function ScholarshipsPage() {
  return <ScholarshipsList />
}
