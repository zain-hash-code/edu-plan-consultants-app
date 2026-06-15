export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface HeaderProps {
  streams: Array<{ id: number; name: string; slug: string }>
  countries: Array<{ id: number; name: string; slug: string }>
  pages: Array<{ id: number; name: string; slug: string }>
  settings: {
    logo: string
    contact1: string
    contact2: string
    email1: string
    email2: string
    instagramUrl: string
    linkedinUrl: string
  }
}
