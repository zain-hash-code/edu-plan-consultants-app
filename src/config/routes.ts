/** Centralised route map — never hardcode paths in components */
export const ROUTES = {
  home: '/',

  // CMS pages
  page: (slug: string) => `/${slug.toLowerCase()}`,

  // MBBS Abroad
  mbbsAbroad: '/mbbs/abroad',
  mbbsIndia: '/mbbs/india',
  country: (slug: string) => `/${slug.toLowerCase()}`,
  university: (countrySlug: string, universitySlug: string) =>
    `/mbbs-in-${countrySlug.toLowerCase()}/${universitySlug}`,
  feeDetail: (id: string | number) => `/fee-detail/${id}`,

  // Courses
  streams: '/stream',
  stream: (name: string) => `/stream/${name}`,
  course: (streamName: string, title: string) => `/stream/${streamName}/${title}`,

  // Student Corner
  studentCorner: (slug: string) => `/${slug}`,
  studentPost: (category: string, slug: string) => `/${category}/${slug}`,

  // Gallery
  photoGallery: '/photo/gallery',
  videoGallery: '/video/gallery',
  gallery: (type: string) => `/${type}/gallery`,

  // Events & Media
  eventMedia: '/event-media',
  eventMediaDetail: (id: string | number, view: string) => `/event-media/${id}/${view}`,

  // Contact
  reachUs: '/reach-us',
  contactUs: '/contact-us',

  // Online form
  onlineForm: '/online/form',

  // Feed / Sitemap
  feed: '/student-corner/feed',
  sitemapXml: '/sitemap.xml',
} as const
