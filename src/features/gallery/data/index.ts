/**
 * Gallery data — selection from production DB `galleries` table.
 * The full DB has 100+ entries; we ship a representative subset.
 *
 * TODO: Replace with → apiClient.get<GalleryItem[]>('/api/gallery?type=photo')
 */

export interface GalleryItem {
  id: number
  type: 'photo' | 'video'
  title: string
  /** For photos: image path. For videos: YouTube URL. */
  description: string
  status: number
}

/** Production paths are `uploads/photo-gallery/{id}/images/...webp` which we
 *  don't have locally — fall back to the gallery-slider images already in
 *  /public/images/gallery used on the homepage. */
const PHOTO_FALLBACKS = Array.from({ length: 12 }, (_, i) => `/images/gallery/gallery-slider-${i + 1}.png`)

const PHOTO_TITLES = [
  'A certificate presentation during the National Workshop on Intellectual Property Rights (IPR), hosted by Kashmir University in collaboration with Edu Plan Consultants',
  'Certificate distribution at the National Workshop on Intellectual Property Rights, organized by Kashmir University in collaboration with Edu Plan Consultants',
  'Honored to welcome the delegation from the International University of Kyrgyzstan to the Edu Plan Consultants office for strategic discussions.',
  'International University of Kyrgyzstan delegates attending the KABOO event, organized by Edu Plan Consultants.',
  'Students from Kashmir engage with a campus presentation by a delegate from the International University of Kyrgyzstan, hosted by Edu Plan Consultants at KABOO Hotel.',
  'At the Edu Plan Consultants event in Kashmir, a university delegate gives students a virtual tour of campus life at the International University of Kyrgyzstan.',
  'Managing Director of EDU PLAN CONSULTANTS shares insights during a visit to Shahid Beheshti University of Medical Sciences',
  'Our brilliant student from Edu Plan Consultants is off to Shahid Beheshti University of Medical Sciences to start their MBBS journey.',
  'A glimpse at Termez University of Economics and Service.',
  'Edu Plan Consultants students at Bukhara State Medical University, Uzbekistan.',
  'Touring the vibrant campus of Eurasian Multidisciplinary University in Tashkent with Edu Plan Consultants',
  'Students of EMU Tashkent practice essential medical procedures in the state-of-the-art Simulation Lab.',
]

export const PHOTO_GALLERY: GalleryItem[] = PHOTO_TITLES.map((title, i) => ({
  id: 145 + i,
  type: 'photo',
  title,
  description: PHOTO_FALLBACKS[i],
  status: 1,
}))

export const VIDEO_GALLERY: GalleryItem[] = [
  { id: 1, type: 'video', title: 'EPC Student Journey — MBBS Abroad',         description: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', status: 1 },
  { id: 2, type: 'video', title: 'Kazan Federal University Campus Tour',      description: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', status: 1 },
  { id: 3, type: 'video', title: 'Tbilisi State Medical University Overview', description: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', status: 1 },
  { id: 4, type: 'video', title: 'Asia International University Hostel Life', description: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', status: 1 },
  { id: 5, type: 'video', title: 'Counsellor Talk — Choosing MBBS Abroad',    description: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', status: 1 },
  { id: 6, type: 'video', title: 'Visa Process Walkthrough',                  description: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', status: 1 },
]
