export interface MbbsIndiaInstitute {
  id: number
  name: string
  logo: string | null
  state: string
  institute_type: string
  about: string | null
}

export interface MbbsIndiaState {
  id: number
  state_name: string
  slug: string
  state_image: string | null
  institutes: MbbsIndiaInstitute[]
}

export interface HomeMbbsIndiaData {
  featured_institutes: MbbsIndiaInstitute[]
  states: MbbsIndiaState[]
}
