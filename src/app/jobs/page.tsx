import type { Metadata } from 'next'
import { BlogCategoryList } from '@/features/studentcorner/components/BlogCategoryList'

export const metadata: Metadata = {
  title: 'Jobs News: Employment News, Career Development Management - Edu Plan Consultants',
  description: 'Get all the latest news on jobs, industry, career development, and advice on career management.',
}

export default function JobsPage() {
  return <BlogCategoryList category="jobs" title="Jobs" pageBg="/images/innerbanner3.jpg" />
}
