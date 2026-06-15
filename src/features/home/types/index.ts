/**
 * Home feature types — shapes mirror the Laravel database exactly.
 * When API integration starts, only services/index.ts changes.
 */

/** Maps to → web_cms_streams table */
export interface Stream {
  id: number
  name: string
  slug: string
  /** Relative path → storageUrl(icon) */
  icon: string
  /** Relative path → storageUrl(hero_img) */
  hero_img: string
  subtext: string
  status: number
  courses: StreamCourse[]
}

/** Maps to → courses table (with herostatus = 1) */
export interface StreamCourse {
  id: number
  title: string
  slug: string
  /** Relative path → storageUrl(icon_img) */
  icon_img: string
  sub_text: string
  stream_id: number
  stream_name: string
  herostatus: number
  status: number
}

/** Maps to → mbbs_countries table */
export interface MbbsCountry {
  id: number
  name: string
  slug: string
  /** Relative path → storageUrl(icon_img) */
  icon_img: string
  status: number
}

/** Maps to → mbbs_coll_unis table (with status=1, remark=1) */
export interface University {
  id: number
  title: string
  slug: string
  /** Relative path → storageUrl(picture) */
  picture: string
  unishortdescription: string
  country_id: number
  country: Pick<MbbsCountry, 'id' | 'name' | 'slug'>
  status: number
  remark: number
}

/** Maps to → web_cms_clientfeedback table */
export interface ClientFeedback {
  id: number
  title: string
  /** Relative path → storageUrl(picture) */
  picture: string
  description: string
}

/** Maps to → web_cms_herosliders table */
export interface HeroSlide {
  id: number
  /** DB stream name — used to set background image and show slide content */
  stream_name: string
  /** Relative path → storageUrl(hero_img) for background */
  hero_img: string
  /** Relative path → storageUrl(stream_icon) */
  stream_icon: string
  subtext: string
  stream_id: number
  /** Courses displayed in the assistant slider for this stream */
  courses: StreamCourse[]
}

/** University item from /home-universities */
export interface HomeUniversity {
  id: number
  title: string
  picture: string | null
  country: string
  description: string | null
}

/** Country with its universities from /home-universities */
export interface HomeCountry {
  id: number
  name: string
  universities: HomeUniversity[]
}

/** Full /home-universities response */
export interface HomeUniversitiesData {
  featured_universities: HomeUniversity[]
  countries: HomeCountry[]
}

/** Course item from /home-courses */
export interface HomeCourse {
  id: number
  title: string
  picture: string | null
  streamName?: string
}

/** Stream with its courses from /home-courses */
export interface HomeCourseStream {
  id: number
  name: string
  courses: HomeCourse[]
}

/** Full /home-courses response */
export interface HomeCoursesData {
  featured_courses: HomeCourse[]
  streams: HomeCourseStream[]
}

/** Image from /home-photo-gallery */
export interface HomePhoto {
  id: number
  /** Proxied image URL (from API `image_path`). */
  picture: string
  /** From API `photo_title`. */
  title: string
}

/** Maps to → web_cms_galleries table (type='photo', remark='1') */
export interface GalleryImage {
  id: number
  title: string
  /** Relative path → storageUrl(picture) */
  picture: string
  type: 'photo' | 'video'
  remark: string
}

/** Visa success story — static data from the visascroll section */
/** Success story from /success-stories */
export interface VisaSuccessStory {
  id: number
  country: string
  /** 'landscape' → top row, 'portrait' → bottom row */
  orientation: 'landscape' | 'portrait'
  /** Proxied visa image URL */
  visaCopy: string
}

/** Homepage aggregate data */
export interface HomePageData {
  streams: Stream[]
  countries: MbbsCountry[]
  universities: University[]
  feedback: ClientFeedback[]
  gallery: GalleryImage[]
  pages: CmsPageRef[]
  generalSettings: SiteGeneralSettings
}

/** Lightweight page reference used in navigation */
export interface CmsPageRef {
  id: number
  name: string
  slug: string
}

/** Parsed from generalsetting rows (indexed by position) */
export interface SiteGeneralSettings {
  siteDescription: string
  logo: string
  footerLogo: string
  contact1: string
  contact2: string
  email1: string
  email2: string
  address: string
  googleMapEmbed: string
  facebookUrl: string
  instagramUrl: string
  linkedinUrl: string
  youtubeUrl: string
  whatsappUrl: string
  favicon: string
}

/** Enquiry form values — submitted from multiple forms on the homepage */
export interface EnquiryFormValues {
  name: string
  email: string
  phone: string
  course: string
  type: string
}

/** Feedback form values */
export interface FeedbackFormValues {
  name: string
  email: string
  message: string
}
