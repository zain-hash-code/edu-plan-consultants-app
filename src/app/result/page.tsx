import type { Metadata } from 'next'
import { BlogCategoryList } from '@/features/studentcorner/components/BlogCategoryList'

export const metadata: Metadata = {
  title: 'Boards Results, University Results - Edu Plan Consultants',
  description: 'Most trusted results portal for Board results, University results & Competitive exam results.',
}

export default function ResultPage() {
  return <BlogCategoryList category="results" title="Results" pageBg="/images/innerbanner4.jpg" />
}
