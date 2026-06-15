/**
 * Student Corner data — sourced from production DB `blogs` table where
 * `category` matches the URL slug. Currently we have a representative subset
 * since the production DB has hundreds of posts.
 *
 * TODO: Replace with → apiClient.get<StudentPost[]>(`/api/student-corner?category=${slug}`)
 */

export interface StudentPost {
  id: number
  category: string
  title: string
  slug: string
  picture: string
  created_at: string
}

export const STUDENT_CATEGORIES: Record<string, { label: string; bg: string; endpoint: string }> = {
  Scholarships:     { label: 'Scholarships',   bg: '/images/innerbanner1.jpg',  endpoint: 'page-scholarships'   },
  'Study-Material': { label: 'Study Material', bg: '/images/innerbanner2.jpg',  endpoint: 'page-study-material' },
  Jobs:             { label: 'Jobs',           bg: '/images/innerbanner3.jpg',  endpoint: 'page-jobs'           },
  Result:           { label: 'Results',        bg: '/images/innerbanner4.jpg',  endpoint: 'page-result'         },
  Notifications:    { label: 'Notifications',  bg: '/images/innerbanner5.jpg',  endpoint: 'page-notifications'  },
  'Edu-News':       { label: 'Edu News',       bg: '/images/innerbanner10.jpg', endpoint: 'page-edu-news'       },
}

const POSTS: StudentPost[] = [
  // Scholarships
  { id: 1, category: 'Scholarships', title: 'JKSSB Scholarship 2026 — Applications Open', slug: 'jkssb-scholarship-2026', picture: '/images/innerbanner12.jpg', created_at: '2026-03-15' },
  { id: 2, category: 'Scholarships', title: 'PM Scholarship Scheme for J&K Students',     slug: 'pm-scholarship-scheme-jk', picture: '/images/innerbanner13.jpg', created_at: '2026-02-20' },
  { id: 3, category: 'Scholarships', title: 'NEET Toppers Scholarship — EPC Partnership',  slug: 'neet-toppers-scholarship', picture: '/images/innerbanner14.jpg', created_at: '2026-01-10' },

  // Study Material
  { id: 4, category: 'Study-Material', title: 'NEET 2026 Mock Test Series — Free PDF',       slug: 'neet-2026-mock-test-series', picture: '/images/innerbanner15.jpg', created_at: '2026-04-01' },
  { id: 5, category: 'Study-Material', title: 'CUET Preparation Guide — Comprehensive Notes', slug: 'cuet-preparation-guide',     picture: '/images/innerbanner16.jpg', created_at: '2026-03-22' },
  { id: 6, category: 'Study-Material', title: 'JEE Mains 2026 Previous Year Papers',          slug: 'jee-mains-2026-papers',      picture: '/images/innerbanner17.jpg', created_at: '2026-02-15' },

  // Jobs
  { id: 7, category: 'Jobs', title: 'JKPSC Medical Officer Recruitment 2026', slug: 'jkpsc-medical-officer-2026', picture: '/images/innerbanner18.jpg', created_at: '2026-04-10' },
  { id: 8, category: 'Jobs', title: 'Bank PO Recruitment — IBPS PO Notification', slug: 'ibps-po-recruitment', picture: '/images/innerbanner19.jpg', created_at: '2026-03-30' },

  // Result
  { id: 9,  category: 'Result', title: 'JKBOSE Class 12 Result 2026 — Out',          slug: 'jkbose-class-12-result-2026', picture: '/images/innerbanner20.jpg', created_at: '2026-05-15' },
  { id: 10, category: 'Result', title: 'NEET UG 2026 Result Announcement Date',       slug: 'neet-ug-2026-result-date', picture: '/images/innerbanner1.jpg',  created_at: '2026-05-10' },

  // Notifications
  { id: 11, category: 'Notifications', title: 'NMC Notification — FMGE 2026 Schedule',         slug: 'nmc-fmge-2026-schedule',  picture: '/images/innerbanner2.jpg', created_at: '2026-04-22' },
  { id: 12, category: 'Notifications', title: 'NTA Important Notice for NEET PG 2026',         slug: 'nta-neet-pg-2026-notice', picture: '/images/innerbanner3.jpg', created_at: '2026-04-15' },

  // Edu News
  { id: 13, category: 'Edu-News', title: 'New NMC Guidelines for FMG Students 2026',      slug: 'nmc-fmg-guidelines-2026', picture: '/images/innerbanner4.jpg', created_at: '2026-05-01' },
  { id: 14, category: 'Edu-News', title: 'India Signs Education MoU with Uzbekistan',     slug: 'india-uzbekistan-edu-mou', picture: '/images/innerbanner5.jpg', created_at: '2026-04-25' },
  { id: 15, category: 'Edu-News', title: 'New Medical Colleges Approved in J&K for 2026', slug: 'new-medical-colleges-jk-2026', picture: '/images/innerbanner10.jpg', created_at: '2026-04-12' },
]

export function getPostsByCategory(categorySlug: string): StudentPost[] {
  return POSTS.filter((p) => p.category === categorySlug)
}
