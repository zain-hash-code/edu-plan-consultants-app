/**
 * Static site settings — sourced from the Laravel blade templates.
 * No API call required; values are hardcoded from the production blade files.
 */

export interface SocialLinks {
  facebook: string
  twitter: string
  instagram: string
  linkedin: string
  youtube: string
  telegram: string
}

export interface GeneralSettings {
  website: {
    name: string
    short_note: string
    address: string
    map_location: string
  }
  branding: {
    header_logo: string
    header_logo_secondary: string
    footer_logo: string
    favicon: string
  }
  contact: {
    primary_phone: string
    secondary_phone: string
    whatsapp_number: string
    primary_email: string
    secondary_email: string
    address: string
    business_hours: string
  }
  social_links: SocialLinks
  header: {
    logo: string
    contact_number: string
    whatsapp_number: string
    email: string
  }
  footer: {
    logo: string
    company_name: string
    short_note: string
    address: string
    contact_numbers: string[]
    emails: string[]
    social_links: SocialLinks
  }
  meta: {
    last_updated_at: string
  }
}

const SOCIAL: SocialLinks = {
  facebook:  'https://www.facebook.com/eduplanconsultants/',
  twitter:   'https://x.com/eduplanconsult/',
  instagram: 'https://www.instagram.com/eduplanconsultants/',
  linkedin:  'https://www.linkedin.com/in/edu-plan-consultants-1981a7265/',
  youtube:   'https://www.youtube.com/channel/UCeFLTpMZardb2EVMYdRWmBw',
  telegram:  'https://t.me/eduplanconsultants',
}

export const STATIC_SETTINGS: GeneralSettings = {
  website: {
    name:         'EduPlan Consultants™',
    short_note:   'EduPlan Consultants™ (EPC) is a renowned name in educational consultancy services. For over a decade, EPC has played a significant role in national and international education by offering comprehensive counselling services to students and having placed students into quality institutions.',
    address:      'Zero Bridge, Rajbagh, Near Modern Hospital, Srinagar, Jammu & Kashmir, India, 190008',
    map_location: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.0073029714827!2d74.82666034977206!3d34.069327047824935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18fd977db4703%3A0x2e5833b4e5ab6826!2sEdu%20Plan%20Consultants!5e0!3m2!1sen!2sin!4v1754680962292!5m2!1sen!2sin',
  },
  branding: {
    header_logo:           '/vendor/themes/edu/img/icons/logo.svg',
    header_logo_secondary: '/vendor/themes/edu/img/icons/logo.svg',
    footer_logo:           '/vendor/themes/edu/img/icons/logo_footer.svg',
    favicon:               '/vendor/themes/edu/img/icons/ed.svg',
  },
  contact: {
    primary_phone:   '+91 7006 (779) (532)',
    secondary_phone: '+91 7298 (082) (243)',
    whatsapp_number: '917006779532',
    primary_email:   'eduplanconsultants@gmail.com',
    secondary_email: 'info@eduplanconsultants.com',
    address:         'Zero Bridge, Rajbagh, Near Modern Hospital, Srinagar, Jammu & Kashmir, India, 190008',
    business_hours:  'Monday to Saturday : 10 AM to 6 PM',
  },
  social_links: SOCIAL,
  header: {
    logo:           '/vendor/themes/edu/img/icons/logo.svg',
    contact_number: '+91 7006 (779) (532)',
    whatsapp_number: '917006779532',
    email:          'eduplanconsultants@gmail.com',
  },
  footer: {
    logo:            '/vendor/themes/edu/img/icons/logo_footer.svg',
    company_name:    'EduPlan Consultants™',
    short_note:      'EduPlan Consultants™ (EPC) is a renowned name in educational consultancy services. For over a decade, EPC has played a significant role in national and international education by offering comprehensive counselling services to students and having placed students into quality institutions.',
    address:         'Zero Bridge, Rajbagh, Near Modern Hospital, Srinagar, Jammu & Kashmir, India, 190008',
    contact_numbers: ['+91 7006 (779) (532)', '+91 7298 (082) (243)'],
    emails:          ['eduplanconsultants@gmail.com', 'info@eduplanconsultants.com'],
    social_links:    SOCIAL,
  },
  meta: {
    last_updated_at: '2025-05-01T00:00:00.000Z',
  },
}
