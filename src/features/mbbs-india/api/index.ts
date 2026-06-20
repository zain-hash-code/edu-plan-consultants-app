import { apiGet } from '@/services/api-client'
import { fixApiImageUrl } from '@/lib/fixApiImageUrl'
import type { HomeMbbsIndiaData, MbbsIndiaInstitute, MbbsIndiaState } from '../types'

interface RawInstitute {
  id: number
  name: string
  logo: string | null
  state: string
  institute_type: string
  about: string | null
}

interface RawState {
  id: number
  state_name: string
  slug: string
  state_image: string | null
  institutes: RawInstitute[]
}

interface RawData {
  featured_institutes: RawInstitute[]
  states: RawState[]
}

function mapInstitute(r: RawInstitute): MbbsIndiaInstitute {
  return {
    id: r.id,
    name: r.name,
    logo: r.logo ? fixApiImageUrl(r.logo) : null,
    state: r.state,
    institute_type: r.institute_type,
    about: r.about,
  }
}

function mapState(r: RawState): MbbsIndiaState {
  return {
    id: r.id,
    state_name: r.state_name,
    slug: r.slug,
    state_image: r.state_image ? fixApiImageUrl(r.state_image) : null,
    institutes: r.institutes.map(mapInstitute),
  }
}

export async function getHomeMbbsIndia(): Promise<HomeMbbsIndiaData> {
  const data = await apiGet<RawData>('/home-mbbs-india')
  return {
    featured_institutes: (data.featured_institutes ?? []).map(mapInstitute),
    states: (data.states ?? []).map(mapState),
  }
}
