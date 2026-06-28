/** Centralised TanStack Query key factory.
 *  All query keys live here — never inline in hooks.
 */
export const queryKeys = {
  // ── Home ──────────────────────────────────────────────────────────────────
  home: {
    all: ['home'] as const,
    heroSlides: () => [...queryKeys.home.all, 'hero-slides'] as const,
    universities: (countryId?: number) =>
      [...queryKeys.home.all, 'universities', countryId] as const,
    streams: () => [...queryKeys.home.all, 'streams'] as const,
    feedback: () => [...queryKeys.home.all, 'feedback'] as const,
    gallery: () => [...queryKeys.home.all, 'gallery'] as const,
    generalSettings: () => [...queryKeys.home.all, 'general-settings'] as const,
    countries: () => [...queryKeys.home.all, 'countries'] as const,
  },

  // ── MBBS India ─────────────────────────────────────────────────────────────
  mbbsIndia: {
    all: ['mbbs-india'] as const,
    home: () => [...queryKeys.mbbsIndia.all, 'home'] as const,
  },

  // ── MBBS Abroad ────────────────────────────────────────────────────────────
  mbbsAbroad: {
    all: ['mbbs-abroad'] as const,
    list: () => [...queryKeys.mbbsAbroad.all, 'list'] as const,
    country: (slug: string) => [...queryKeys.mbbsAbroad.all, 'country', slug] as const,
    university: (slug: string) => [...queryKeys.mbbsAbroad.all, 'university', slug] as const,
    feeDetail: (id: number) => [...queryKeys.mbbsAbroad.all, 'fee-detail', id] as const,
  },

  // ── Courses ────────────────────────────────────────────────────────────────
  courses: {
    all: ['courses'] as const,
    streams: () => [...queryKeys.courses.all, 'streams'] as const,
    stream: (name: string) => [...queryKeys.courses.all, 'stream', name] as const,
    course: (streamName: string, title: string) =>
      [...queryKeys.courses.all, 'course', streamName, title] as const,
  },

  // ── Student Corner ─────────────────────────────────────────────────────────
  studentCorner: {
    all: ['student-corner'] as const,
    category: (slug: string) => [...queryKeys.studentCorner.all, 'category', slug] as const,
    post: (category: string, slug: string) =>
      [...queryKeys.studentCorner.all, 'post', category, slug] as const,
  },

  // ── Events & Media ─────────────────────────────────────────────────────────
  eventMedia: {
    all: ['event-media'] as const,
    list: () => [...queryKeys.eventMedia.all, 'list'] as const,
    detail: (id: number, view: string) =>
      [...queryKeys.eventMedia.all, 'detail', id, view] as const,
  },

  // ── Gallery ────────────────────────────────────────────────────────────────
  gallery: {
    all: ['gallery'] as const,
    byType: (type: string) => [...queryKeys.gallery.all, type] as const,
  },

  // ── CMS Pages ─────────────────────────────────────────────────────────────
  cmsPages: {
    all: ['cms-pages'] as const,
    page: (slug: string) => [...queryKeys.cmsPages.all, slug] as const,
    list: () => [...queryKeys.cmsPages.all, 'list'] as const,
  },

  // ── Scholarship Exams ──────────────────────────────────────────────────────
  exams: {
    all: ['exams'] as const,
    list: () => [...queryKeys.exams.all, 'list'] as const,
    homeList: () => [...queryKeys.exams.all, 'home-list'] as const,
  },

  // ── Top Institutes (logo marquee) ──────────────────────────────────────────
  topUniversities: {
    all: ['top-universities'] as const,
    logos: () => [...queryKeys.topUniversities.all, 'logos'] as const,
  },

  // ── Global Search ──────────────────────────────────────────────────────────
  search: {
    all: ['search'] as const,
    results: (q: string) => [...queryKeys.search.all, q] as const,
  },
} as const
