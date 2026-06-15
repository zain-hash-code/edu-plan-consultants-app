'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useUiStore } from '@/stores/uiStore'
import { ROUTES } from '@/config/routes'
import { NeetUgMobileMenu } from './NeetUgMobileMenu'
import type { HeaderProps } from './types'

type MobileMenuProps = Pick<HeaderProps, 'streams' | 'countries' | 'pages' | 'settings'>

export function MobileMenu({ streams, countries, pages, settings }: MobileMenuProps) {
  const { isMobileMenuOpen, closeMobileMenu, openEnquiryPopup } = useUiStore()

  // Prevent body scroll while open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMobileMenuOpen])

  if (!isMobileMenuOpen) return null

  return (
    <div className="fixed inset-0 z-[150] flex flex-col overflow-y-auto bg-white pb-8">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 shadow">
        <Link href={ROUTES.home} onClick={closeMobileMenu}>
          <Image src={settings.logo} alt="Edu Plan Consultants" width={150} height={40} className="h-10 w-auto" />
        </Link>
        <button
          onClick={closeMobileMenu}
          className="flex h-11 w-11 items-center justify-center rounded-md text-text-dark"
          aria-label="Close menu"
        >
          <Image src="/icons/menu-item-cross.svg" alt="Close" width={20} height={20} />
        </button>
      </div>

      {/* Contact info */}
      <div className="border-b border-card-border px-4 py-3">
        <a href={`tel:${settings.contact1}`} className="mb-1 flex items-center gap-2 text-sm text-text-dark">
          <Image src="/icons/phone icon-blue.svg" alt="" width={16} height={16} />
          {settings.contact1}
        </a>
        <a href={`mailto:${settings.email1}`} className="flex items-center gap-2 text-sm text-text-dark">
          <Image src="/icons/icon_email-blue.svg" alt="" width={16} height={16} />
          {settings.email1}
        </a>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-4">
        <ul className="space-y-1">
          <MobileNavItem label="HOME" href={ROUTES.home} onClose={closeMobileMenu} />

          <MobileNavGroup label="WHO WE ARE">
            {pages.slice(0, 3).map((p) => (
              <MobileNavItem key={p.id} label={p.name.toUpperCase()} href={ROUTES.page(p.slug)} onClose={closeMobileMenu} />
            ))}
          </MobileNavGroup>

          <MobileNavGroup label="SERVICES">
            {pages.slice(3, 11).map((p) => (
              <MobileNavItem key={p.id} label={p.name.toUpperCase()} href={ROUTES.page(p.slug)} onClose={closeMobileMenu} />
            ))}
          </MobileNavGroup>

          <MobileNavGroup label="COURSES">
            {streams.map((s) => (
              <MobileNavItem key={s.id} label={s.name.toUpperCase()} href={ROUTES.stream(s.slug)} onClose={closeMobileMenu} />
            ))}
          </MobileNavGroup>

          <MobileNavItem label="STUDY IN INDIA" href="#" onClose={closeMobileMenu} />

          {/* NEET UG — dynamic accordion (Year → State/Region → Category) from API */}
          <NeetUgMobileMenu onClose={closeMobileMenu} />

          <MobileNavGroup label="MBBS ABROAD">
            {countries.map((c) => (
              <MobileNavItem key={c.id} label={c.name.toUpperCase()} href={ROUTES.country(c.slug)} onClose={closeMobileMenu} />
            ))}
            <MobileNavItem label="VIEW ALL COUNTRIES" href={ROUTES.mbbsAbroad} onClose={closeMobileMenu} />
          </MobileNavGroup>

          <MobileNavGroup label="MEDIA">
            <MobileNavItem label="PHOTO GALLERY" href={ROUTES.photoGallery} onClose={closeMobileMenu} />
            <MobileNavItem label="VIDEO GALLERY" href={ROUTES.videoGallery} onClose={closeMobileMenu} />
            <MobileNavItem label="EVENTS AND MEDIA" href={ROUTES.eventMedia} onClose={closeMobileMenu} />
          </MobileNavGroup>

          <MobileNavItem label="REACH US" href={ROUTES.reachUs} onClose={closeMobileMenu} />

          <MobileNavGroup label="STUDENT CORNER">
            {(['Scholarships','Study-Material','Jobs','Result','Notifications','Edu-News'] as const).map((cat) => (
              <MobileNavItem key={cat} label={cat.replace(/-/g, ' ').toUpperCase()} href={ROUTES.studentCorner(cat)} onClose={closeMobileMenu} />
            ))}
          </MobileNavGroup>
        </ul>
      </nav>

      {/* Apply button */}
      <div className="px-4">
        <button
          onClick={() => { openEnquiryPopup(); closeMobileMenu() }}
          className="w-full rounded-md brand-gradient py-3 font-semibold text-white"
        >
          Apply Online
        </button>
      </div>
    </div>
  )
}

function MobileNavItem({ label, href, onClose }: { label: string; href: string; onClose: () => void }) {
  return (
    <li>
      <Link
        href={href}
        onClick={onClose}
        className="block rounded py-2.5 pl-2 text-sm font-medium text-text-dark hover:brand-gradient-text"
      >
        {label}
      </Link>
    </li>
  )
}

function MobileNavGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between rounded py-2.5 pl-2 text-sm font-semibold text-text-dark">
          {label}
          <span className="transition-transform group-open:rotate-180">▾</span>
        </summary>
        <ul className="ml-4 mt-1 space-y-1 border-l border-brand-blue pl-3">
          {children}
        </ul>
      </details>
    </li>
  )
}
