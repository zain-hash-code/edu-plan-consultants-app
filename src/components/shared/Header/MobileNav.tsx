'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import {
  useNeetUgYears,
  useNeetUgStates,
  useNeetUgStateContentPages,
} from '@/features/neetug/hooks'
import {
  statesForYear,
  categoriesForState,
  neetUgStateUrl,
  neetUgContentUrl,
} from '@/features/neetug/api'
import type { NeetUgState, NeetUgCategoryPage } from '@/features/neetug/types'
import { useHomeMbbsIndia } from '@/features/mbbs-india/hooks'
import { STUDY_IN_INDIA } from '@/config/menus'

/* eslint-disable @next/next/no-img-element */

/**
 * Mobile navigation drawer — the touch replacement for the hover-based desktop
 * navbar. The desktop nav (`.header__list`) is hidden under ~992px by the theme
 * CSS and its flyouts are hover-only, so on phones/tablets there was previously
 * no way to navigate. This drawer mirrors the exact same structure using
 * <details> accordions and is styled by responsive-fixes.css (`mnav-*` classes).
 *
 * It does NOT use Tailwind (the project doesn't load Tailwind at runtime) — all
 * styling is plain CSS scoped to the `mnav-` prefix.
 */

const slug = (s: string) => s.replace(/\s+/g, '-').toLowerCase()

const STATE_WISE_LABEL = 'State Wise Institutes & Fee'

export interface MobileNavProps {
  open: boolean
  onClose: () => void
  streams: { id: number; name: string }[]
  countries: { id: number; name: string }[]
  pages: { name: string }[]
  logo: string
  onApply: () => void
}

export function MobileNav({
  open,
  onClose,
  streams,
  countries,
  pages,
  logo,
  onApply,
}: MobileNavProps) {
  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <>
      <div
        className={`mnav-overlay${open ? ' mnav-overlay--open' : ''}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        className={`mnav-drawer${open ? ' mnav-drawer--open' : ''}`}
        aria-hidden={!open}
        role="dialog"
        aria-label="Main menu"
      >
        <div className="mnav-head">
          <img className="mnav-logo" src={logo} alt="Edu Plan Consultants" />
          <button className="mnav-close" onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>

        <nav className="mnav-body">
          <ul className="mnav-list">
            <li>
              <Link className="mnav-link" href="/" onClick={onClose}>
                HOME
              </Link>
            </li>

            <MGroup label="WHO WE ARE">
              {pages.slice(0, 3).map((p) => (
                <MItem key={p.name} label={p.name} href={`/${slug(p.name)}`} onClose={onClose} />
              ))}
            </MGroup>

            <MGroup label="SERVICES">
              {pages.slice(3, 11).map((p) => (
                <MItem key={p.name} label={p.name} href={`/${slug(p.name)}`} onClose={onClose} />
              ))}
            </MGroup>

            <MGroup label="COURSES">
              <MItem label="All Courses" href="/courses" onClose={onClose} />
              {streams.map((s) => (
                <MItem key={s.id} label={s.name} href={`/stream/${s.name}`} onClose={onClose} />
              ))}
            </MGroup>

            <NeetUgAccordion onClose={onClose} />

            <MbbsIndiaAccordion onClose={onClose} />

            <MGroup label="MBBS ABROAD">
              {countries.map((c) => (
                <MItem key={c.id} label={c.name} href={`/${slug(c.name)}`} onClose={onClose} />
              ))}
              <MItem label="View All Countries" href="/mbbs/abroad" onClose={onClose} />
            </MGroup>

            <MGroup label="STUDY IN INDIA">
              {STUDY_IN_INDIA.map((m) => (
                <MItem key={m.href} label={m.label} href={m.href} onClose={onClose} />
              ))}
            </MGroup>

            <MGroup label="MEDIA">
              <MItem label="Photo Gallery" href="/photo/gallery" onClose={onClose} />
              <MItem label="Video Gallery" href="/video/gallery" onClose={onClose} />
              <MItem label="Events and Media" href="/event-media" onClose={onClose} />
            </MGroup>

            <li>
              <Link className="mnav-link" href="/reach-us" onClick={onClose}>
                REACH US
              </Link>
            </li>

            <MGroup label="STUDENT CORNER">
              <MItem label="Scholarships" href="/scholarships" onClose={onClose} />
              <MItem label="Study Material" href="/study-material" onClose={onClose} />
              <MItem label="Jobs" href="/jobs" onClose={onClose} />
              <MItem label="Results" href="/result" onClose={onClose} />
              <MItem label="Notifications" href="/notifications" onClose={onClose} />
              <MItem label="Edu News" href="/edu-news" onClose={onClose} />
            </MGroup>
          </ul>

          <button
            className="mnav-apply"
            onClick={() => {
              onClose()
              onApply()
            }}
          >
            Apply online
          </button>
        </nav>
      </aside>
    </>
  )
}

function MbbsIndiaAccordion({ onClose }: { onClose: () => void }) {
  const { data } = useHomeMbbsIndia()
  const states = data?.states ?? []

  return (
    <MGroup label="MBBS INDIA">
      <MItem label="Government Medical Colleges" href="/government-medical-colleges" onClose={onClose} />
      <MItem label="Private Medical Colleges" href="/private-medical-colleges" onClose={onClose} />
      {states.map((s) => (
        <MItem key={s.id} label={`MBBS in ${s.state_name}`} href={`/mbbs-in-${s.slug}`} onClose={onClose} />
      ))}
      <MItem label="View All States" href="/mbbs/india" onClose={onClose} />
    </MGroup>
  )
}

function MItem({ label, href, onClose }: { label: string; href: string; onClose: () => void }) {
  return (
    <li>
      <a className="mnav-sublink" href={href} rel="canonical" onClick={onClose}>
        {label}
      </a>
    </li>
  )
}

function MGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li>
      <details className="mnav-group">
        <summary className="mnav-summary">
          <span>{label}</span>
          <span className="mnav-chevron" aria-hidden>
            ▾
          </span>
        </summary>
        <ul className="mnav-sublist">{children}</ul>
      </details>
    </li>
  )
}

/** NEET UG accordion — same data/hierarchy as the desktop flyout, plain CSS. */
function NeetUgAccordion({ onClose }: { onClose: () => void }) {
  const { data: years } = useNeetUgYears()
  const { data: states } = useNeetUgStates()
  const { data: categoryPages } = useNeetUgStateContentPages()

  const yearGroups = years ?? []

  return (
    <MGroup label="NEET UG">
      {yearGroups.length === 0 ? (
        <li>
          <span className="mnav-sublink mnav-muted">Loading…</span>
        </li>
      ) : (
        yearGroups.map((g) => {
          const { states: normalStates, specialRegions } = statesForYear(states ?? [], g.year.id)
          const allStates = [...normalStates, ...specialRegions]
          return (
            <li key={g.year.id}>
              <details className="mnav-group">
                <summary className="mnav-summary mnav-summary--sub">
                  <span>{g.year.year}</span>
                  <span className="mnav-chevron" aria-hidden>
                    ▾
                  </span>
                </summary>
                <ul className="mnav-sublist">
                  {g.pages.map((p) => (
                    <MItem key={p.id} label={p.title} href={p.frontend_url} onClose={onClose} />
                  ))}
                  {allStates.length > 0 && (
                    <li>
                      <details className="mnav-group">
                        <summary className="mnav-summary mnav-summary--sub">
                          <span>{STATE_WISE_LABEL}</span>
                          <span className="mnav-chevron" aria-hidden>
                            ▾
                          </span>
                        </summary>
                        <ul className="mnav-sublist">
                          {allStates.map((s) => (
                            <StateNode
                              key={s.slug}
                              state={s}
                              basePath={g.year.slug}
                              categories={categoriesForState(categoryPages ?? [], s.id)}
                              onClose={onClose}
                            />
                          ))}
                        </ul>
                      </details>
                    </li>
                  )}
                </ul>
              </details>
            </li>
          )
        })
      )}
    </MGroup>
  )
}

function StateNode({
  state,
  basePath,
  categories,
  onClose,
}: {
  state: NeetUgState
  basePath: string
  categories: NeetUgCategoryPage[]
  onClose: () => void
}) {
  if (categories.length === 0) {
    return <MItem label={state.title} href={neetUgStateUrl(basePath, state.slug)} onClose={onClose} />
  }
  return (
    <li>
      <details className="mnav-group">
        <summary className="mnav-summary mnav-summary--sub">
          <span>{state.title}</span>
          <span className="mnav-chevron" aria-hidden>
            ▾
          </span>
        </summary>
        <ul className="mnav-sublist">
          {categories.map((c) => (
            <MItem
              key={c.id}
              label={c.category_label}
              href={neetUgContentUrl(basePath, state.slug, c.slug)}
              onClose={onClose}
            />
          ))}
        </ul>
      </details>
    </li>
  )
}
