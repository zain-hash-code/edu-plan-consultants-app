import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { STUDENT_CATEGORIES } from '@/features/studentcorner/data'
import { cmsMetadata, safeGetCmsPageServer } from '@/features/pages/api'
import { StudentCornerContent } from '@/features/studentcorner/components/StudentCornerContent'
import { ScholarshipsList } from '@/features/studentcorner/components/ScholarshipsList'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = STUDENT_CATEGORIES[slug]
  if (!cat) return { title: 'Student Corner' }
  return cmsMetadata(cat.endpoint, {
    title: `${cat.label} - Student Corner | Edu Plan Consultants`,
    description: `Latest ${cat.label} updates for students.`,
  })
}

export default async function StudentCornerCategoryPage({ params }: Props) {
  const { slug } = await params
  const cat = STUDENT_CATEGORIES[slug]
  if (!cat) return notFound()

  // Scholarships: fully dynamic from /blogs/scholarships/list API
  if (slug === 'scholarships') {
    return <ScholarshipsList />
  }

  // All other categories: CMS-backed content
  const page = await safeGetCmsPageServer(cat.endpoint)

  return (
    <>
      {page?.schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(page.schema) }}
        />
      )}
      <StudentCornerContent
        label={cat.label}
        endpoint={cat.endpoint}
        fallbackBg={cat.bg}
      />
    </>
  )
}
