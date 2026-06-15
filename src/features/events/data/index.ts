/**
 * Events/Media data — sourced from production DB `eventmedia` table.
 *
 * TODO: Replace with → apiClient.get<EventMedia[]>('/api/event-media')
 */

export interface EventMedia {
  id: number
  category: string
  title: string
  picture: string
  description?: string
  status: number
}

export const EVENT_MEDIA: EventMedia[] = [
  {
    id: 1,
    category: 'News',
    title: 'EPC Partners with Asia International University, Uzbekistan',
    picture: '/images/innerbanner1.jpg',
    description: 'Edu Plan Consultants signs a strategic partnership with Asia International University, Bukhara to streamline MBBS admissions for international students.',
    status: 1,
  },
  {
    id: 2,
    category: 'Events',
    title: 'KABOO Event: International University of Kyrgyzstan Delegation',
    picture: '/images/innerbanner2.jpg',
    description: 'Hosting the delegation from the International University of Kyrgyzstan at the KABOO Hotel for an enriching session with our students in Kashmir.',
    status: 1,
  },
  {
    id: 3,
    category: 'Media',
    title: 'National Workshop on Intellectual Property Rights',
    picture: '/images/innerbanner3.jpg',
    description: 'Certificate distribution at the National Workshop on Intellectual Property Rights, organized by Kashmir University in collaboration with Edu Plan Consultants.',
    status: 1,
  },
  {
    id: 4,
    category: 'Events',
    title: 'Future Doctors Departure to Bukhara State Medical University',
    picture: '/images/innerbanner4.jpg',
    description: 'Second batch of future doctors from Edu Plan Consultants, departing for Bukhara State Medical University, Uzbekistan.',
    status: 1,
  },
  {
    id: 5,
    category: 'News',
    title: 'EPC and Global Banking School Malta Partnership',
    picture: '/images/innerbanner5.jpg',
    description: 'EDU PLAN CONSULTANTS and Global Banking School Malta join forces to create tailored educational pathways and enhanced student support.',
    status: 1,
  },
  {
    id: 6,
    category: 'Media',
    title: 'MD Visits Shahid Beheshti University of Medical Sciences',
    picture: '/images/innerbanner10.jpg',
    description: 'Managing Director of EDU PLAN CONSULTANTS shares insights during a visit to Shahid Beheshti University of Medical Sciences.',
    status: 1,
  },
  {
    id: 7,
    category: 'Events',
    title: 'Tashkent State Dental Institute Campus Visit',
    picture: '/images/innerbanner11.jpg',
    description: 'Managing Director of Edu Plan Consultants at Tashkent State Dental Institute.',
    status: 1,
  },
  {
    id: 8,
    category: 'News',
    title: 'Eurasian Multidisciplinary University Site Visit',
    picture: '/images/innerbanner12.jpg',
    description: 'A productive site visit at the dynamic campus of Tashkent\'s Eurasian Multidisciplinary University (EMU). Exploring facilities and discussing pathways for aspiring medical students with the team from Edu Plan Consultants.',
    status: 1,
  },
  {
    id: 9,
    category: 'Media',
    title: 'Hiten Tejwani Visits Edu Plan Consultants Office',
    picture: '/images/innerbanner13.jpg',
    description: 'Had the pleasure of hosting renowned actor Hiten Tejwani at the Edu Plan office.',
    status: 1,
  },
]
