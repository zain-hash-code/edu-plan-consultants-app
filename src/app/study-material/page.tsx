import type { Metadata } from 'next'
import { BlogCategoryList } from '@/features/studentcorner/components/BlogCategoryList'

export const metadata: Metadata = {
  title: 'Study Material - Edu Plan Consultants',
  description: 'Get free study material including notes, sample papers, question banks and mind maps.',
}

export default function StudyMaterialPage() {
  return <BlogCategoryList category="study-material" title="Study Material" pageBg="/images/innerbanner2.jpg" />
}
