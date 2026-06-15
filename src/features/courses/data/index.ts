/**
 * Courses data — sourced VERBATIM from production DB `courses` table where
 * status=1. The blade query is:
 *   $stream->hasCourse()->where('status','=',1)->paginate(16)
 *
 * Only courses with status=1 are shown — that's why each stream has exactly
 * 2 courses on the live site (e.g. Medical → MBBS + B.Sc OT Technology).
 *
 * Picture paths point to `uploads/courses/{id}/featured-image/{file}` which
 * are NOT in the local codebase, so we fall back to the matching banner.
 *
 * TODO: Replace with → apiClient.get<Course[]>(`/api/streams/${streamSlug}/courses`)
 */

export interface Course {
  id: number
  stream_id: number
  /** Stream name as in the DB `streams.name` column — used by the line-country
   *  ribbon overlay on each card and to build the course URL. */
  stream_name: string
  title: string
  slug: string
  picture: string
}

const FALLBACK = '/images/innerbanner1.jpg'

export const COURSES: Course[] = [
  // ── Medical (id 26) ──────────────────────────────────────────────────────
  { id: 4,   stream_id: 26, stream_name: 'Medical',     title: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', slug: 'bachelor-of-medicine-and-bachelor-of-surgery-mbbs', picture: '/images/innerbanner4.jpg' },
  { id: 13,  stream_id: 26, stream_name: 'Medical',     title: 'Bachelor of Science in Operation Theatre Technology', slug: 'bachelor-of-science-in-operation-theatre-technology', picture: '/images/innerbanner10.jpg' },

  // ── Engineering (id 25) ──────────────────────────────────────────────────
  { id: 17,  stream_id: 25, stream_name: 'Engineering', title: 'B.Tech in Cyber Security Engineering',                 slug: 'b-tech-in-cyber-security-engineering',                picture: '/images/innerbanner11.jpg' },
  { id: 21,  stream_id: 25, stream_name: 'Engineering', title: 'B.Tech in Software Engineering',                       slug: 'b-tech-in-software-engineering',                      picture: '/images/innerbanner12.jpg' },

  // ── Arts (id 24) ─────────────────────────────────────────────────────────
  { id: 27,  stream_id: 24, stream_name: 'Arts',        title: 'Bachelor of Arts in English Literature',               slug: 'bachelor-of-arts-in-english-literature',              picture: '/images/innerbanner13.jpg' },
  { id: 29,  stream_id: 24, stream_name: 'Arts',        title: 'Bachelor of Design in Fashion Design',                 slug: 'bachelor-of-design-in-fashion-design',                picture: '/images/innerbanner14.jpg' },

  // ── Science (id 23) ──────────────────────────────────────────────────────
  { id: 36,  stream_id: 23, stream_name: 'Science',     title: 'Bachelor of Technology in Artificial Intelligence and Machine Learning', slug: 'bachelor-of-technology-in-artificial-intelligence-and-machine-learning', picture: '/images/innerbanner15.jpg' },
  { id: 43,  stream_id: 23, stream_name: 'Science',     title: 'Bachelor of Science in Nursing',                        slug: 'bachelor-of-science-in-nursing',                      picture: '/images/innerbanner16.jpg' },

  // ── Management (id 22) ───────────────────────────────────────────────────
  { id: 47,  stream_id: 22, stream_name: 'Management',  title: 'Bachelor of Business Administration (BBA)',             slug: 'bachelor-of-business-administration-bba',             picture: '/images/innerbanner17.jpg' },
  { id: 49,  stream_id: 22, stream_name: 'Management',  title: 'Bachelor of Business Administration in Business Analytics', slug: 'bachelor-of-business-administration-in-business-analytics', picture: '/images/innerbanner18.jpg' },

  // ── Commerce (id 21) ─────────────────────────────────────────────────────
  { id: 57,  stream_id: 21, stream_name: 'Commerce',    title: 'Bachelor of Commerce in Accounting and Finance',        slug: 'bachelor-of-commerce-in-accounting-and-finance',      picture: '/images/innerbanner19.jpg' },
  { id: 59,  stream_id: 21, stream_name: 'Commerce',    title: 'Bachelor of Commerce in Banking and Insurance',         slug: 'bachelor-of-commerce-in-banking-and-insurance',       picture: '/images/innerbanner20.jpg' },

  // ── Education (id 20) ────────────────────────────────────────────────────
  { id: 68,  stream_id: 20, stream_name: 'Education',                title: 'Master of Education (M.Ed.)',               slug: 'master-of-education-m-ed',                    picture: '/images/innerbanner1.jpg' },
  { id: 73,  stream_id: 20, stream_name: 'Education',                title: 'Master of Physical Education (M.P.Ed.)',    slug: 'master-of-physical-education-m-p-ed-2',       picture: '/images/innerbanner2.jpg' },

  // ── Design (id 19) ───────────────────────────────────────────────────────
  { id: 78,  stream_id: 19, stream_name: 'Design',                   title: 'Bachelor of Design in UI/UX Design',        slug: 'bachelor-of-design-in-ui-ux-design',          picture: '/images/innerbanner3.jpg' },
  { id: 83,  stream_id: 19, stream_name: 'Design',                   title: 'Bachelor of Design in Product Design',      slug: 'bachelor-of-design-in-product-design',        picture: '/images/innerbanner4.jpg' },

  // ── Paramedical (id 18) ──────────────────────────────────────────────────
  { id: 90,  stream_id: 18, stream_name: 'Paramedical',              title: 'Bachelor of Operation Theatre Technology',  slug: 'bachelor-of-operation-theatre-technology',    picture: '/images/innerbanner5.jpg' },
  { id: 96,  stream_id: 18, stream_name: 'Paramedical',              title: 'Bachelor of Anesthesia Technology',         slug: 'bachelor-of-anesthesia-technology',           picture: '/images/innerbanner10.jpg' },

  // ── Computer Applications (id 17) ────────────────────────────────────────
  { id: 99,  stream_id: 17, stream_name: 'Computer Applications',    title: 'Master of Computer Applications (MCA)',     slug: 'master-of-computer-applications-mca',         picture: '/images/innerbanner11.jpg' },
  { id: 105, stream_id: 17, stream_name: 'Computer Applications',    title: 'Bachelor of Computer Applications in Data Science', slug: 'bachelor-of-computer-applications-in-data-science', picture: '/images/innerbanner12.jpg' },

  // ── Hotel Management (id 16) ─────────────────────────────────────────────
  { id: 108, stream_id: 16, stream_name: 'Hotel Management',         title: 'Bachelor of Hotel Management',              slug: 'bachelor-of-hotel-management-3',              picture: '/images/innerbanner13.jpg' },
  { id: 112, stream_id: 16, stream_name: 'Hotel Management',         title: 'Diploma in Hotel Management',               slug: 'diploma-in-hotel-management',                 picture: '/images/innerbanner14.jpg' },

  // ── Law (id 15) ──────────────────────────────────────────────────────────
  { id: 120, stream_id: 15, stream_name: 'Law',                      title: 'Bachelor of Business Administration and Bachelor of Laws (BBA LLB)', slug: 'bachelor-of-business-administration-and-bachelor-of-laws-bba-llb', picture: '/images/innerbanner15.jpg' },
  { id: 125, stream_id: 15, stream_name: 'Law',                      title: 'Diploma in Corporate Law',                  slug: 'diploma-in-corporate-law',                    picture: '/images/innerbanner16.jpg' },

  // ── Mass Communications (id 14) ──────────────────────────────────────────
  { id: 129, stream_id: 14, stream_name: 'Mass Communications',      title: 'Bachelor of Journalism and Mass Communication', slug: 'bachelor-of-journalism-and-mass-communication', picture: '/images/innerbanner17.jpg' },
  { id: 131, stream_id: 14, stream_name: 'Mass Communications',      title: 'Bachelor of Media Studies',                 slug: 'bachelor-of-media-studies',                   picture: '/images/innerbanner18.jpg' },

  // ── Agriculture (id 13) ──────────────────────────────────────────────────
  { id: 138, stream_id: 13, stream_name: 'Agriculture',              title: 'Bachelor of Science in Agriculture',        slug: 'bachelor-of-science-in-agriculture',          picture: '/images/innerbanner19.jpg' },
  { id: 142, stream_id: 13, stream_name: 'Agriculture',              title: 'Bachelor of Science in Fisheries',          slug: 'bachelor-of-science-in-fisheries',            picture: '/images/innerbanner20.jpg' },

  // ── Animation (id 12) ────────────────────────────────────────────────────
  { id: 151, stream_id: 12, stream_name: 'Animation',                title: 'Diploma in VFX and Animation',              slug: 'diploma-in-vfx-and-animation',                picture: '/images/innerbanner1.jpg' },
  { id: 153, stream_id: 12, stream_name: 'Animation',                title: 'Bachelor of Design in Animation',           slug: 'bachelor-of-design-in-animation',             picture: '/images/innerbanner2.jpg' },

  // ── Pharmacy (id 11) ─────────────────────────────────────────────────────
  { id: 159, stream_id: 11, stream_name: 'Pharmacy',                 title: 'Bachelor of Pharmacy (B.Pharm)',            slug: 'bachelor-of-pharmacy-b-pharm',                picture: '/images/innerbanner3.jpg' },
  { id: 164, stream_id: 11, stream_name: 'Pharmacy',                 title: 'Master of Pharmacy in Clinical Pharmacy',   slug: 'master-of-pharmacy-in-clinical-pharmacy',     picture: '/images/innerbanner4.jpg' },

  // ── Veterinary Sciences (id 10) ──────────────────────────────────────────
  { id: 169, stream_id: 10, stream_name: 'Veterinary Sciences',      title: 'Diploma in Veterinary Science',             slug: 'diploma-in-veterinary-science',               picture: FALLBACK },
  { id: 173, stream_id: 10, stream_name: 'Veterinary Sciences',      title: 'Veterinary Nursing',                        slug: 'veterinary-nursing',                          picture: '/images/innerbanner5.jpg' },

  // ── Aviation (id 9) ──────────────────────────────────────────────────────
  { id: 180, stream_id: 9,  stream_name: 'Aviation',                 title: 'Bachelor of Science in Aviation',           slug: 'bachelor-of-science-in-aviation',             picture: '/images/innerbanner10.jpg' },
  { id: 186, stream_id: 9,  stream_name: 'Aviation',                 title: 'Bachelor of Science in Aircraft Maintenance', slug: 'bachelor-of-science-in-aircraft-maintenance', picture: '/images/innerbanner11.jpg' },

  // ── Dental (id 8) ────────────────────────────────────────────────────────
  { id: 188, stream_id: 8,  stream_name: 'Dental',                   title: 'Bachelor of Dental Surgery (BDS)',          slug: 'bachelor-of-dental-surgery-bds',              picture: '/images/innerbanner12.jpg' },
  { id: 190, stream_id: 8,  stream_name: 'Dental',                   title: 'Diploma in Dental Hygienist',               slug: 'diploma-in-dental-hygienist',                 picture: '/images/innerbanner13.jpg' },

  // ── Architecture (id 7) ──────────────────────────────────────────────────
  { id: 198, stream_id: 7,  stream_name: 'Architecture',             title: 'Bachelor of Architecture (B.Arch)',         slug: 'bachelor-of-architecture-b-arch',             picture: '/images/innerbanner14.jpg' },
  { id: 206, stream_id: 7,  stream_name: 'Architecture',             title: 'Bachelor of Construction Management',       slug: 'bachelor-of-construction-management',         picture: '/images/innerbanner15.jpg' },

  // ── Vocational Courses (id 6) ────────────────────────────────────────────
  { id: 211, stream_id: 6,  stream_name: 'Vocational Courses',       title: 'Diploma in Digital Marketing',              slug: 'diploma-in-digital-marketing',                picture: '/images/innerbanner16.jpg' },
  { id: 213, stream_id: 6,  stream_name: 'Vocational Courses',       title: 'Diploma in Hospitality and Tourism Management', slug: 'diploma-in-hospitality-and-tourism-management', picture: '/images/innerbanner17.jpg' },
]

export function getCoursesByStreamId(streamId: number): Course[] {
  return COURSES.filter((c) => c.stream_id === streamId)
}

export function getCoursesByStreamName(streamName: string): Course[] {
  return COURSES.filter((c) => c.stream_name.toLowerCase() === streamName.toLowerCase())
}
