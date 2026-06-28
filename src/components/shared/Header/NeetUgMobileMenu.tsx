'use client'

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

/** Label for the entry that opens the states/regions tree under a year. */
const STATE_WISE_LABEL = 'State Wise Institutes & Fee'

/**
 * NEET UG mobile navbar accordion — same data/hierarchy as the desktop flyout.
 * NEET UG → Year → (year pages + "State Wise Institutes & Fee" → States → Category
 * pages). Nested <details>. Slots into MobileMenu's nav list; links use `frontend_url`.
 */
export function NeetUgMobileMenu({ onClose }: { onClose: () => void }) {
  const { data: years } = useNeetUgYears()
  const { data: states } = useNeetUgStates()
  const { data: categoryPages } = useNeetUgStateContentPages()

  const yearGroups = years ?? []

  return (
    <Group label="NEET UG">
      {yearGroups.length === 0 ? (
        <li className="py-2.5 pl-2 text-sm text-text-dark">Loading…</li>
      ) : (
        yearGroups.map((g) => {
          const { states: normalStates, specialRegions } = statesForYear(
            states ?? [],
            g.year.id,
          )
          const allStates = [...normalStates, ...specialRegions]
          return (
            <Group key={g.year.id} label={g.year.year}>
              {g.pages.map((p) => (
                <Item key={p.id} label={p.title} href={p.frontend_url} onClose={onClose} />
              ))}
              {allStates.length > 0 && (
                <Group label={STATE_WISE_LABEL}>
                  {allStates.map((s) => (
                    <StateNode
                      key={s.slug}
                      state={s}
                      basePath={g.year.slug}
                      categories={categoriesForState(categoryPages ?? [], s.id)}
                      onClose={onClose}
                    />
                  ))}
                </Group>
              )}
            </Group>
          )
        })
      )}
    </Group>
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
    return <Item label={state.title} href={neetUgStateUrl(basePath, state.slug)} onClose={onClose} />
  }
  return (
    <Group label={state.title}>
      {categories.map((c) => (
        <Item
          key={c.id}
          label={c.category_label}
          href={neetUgContentUrl(basePath, state.slug, c.slug)}
          onClose={onClose}
        />
      ))}
    </Group>
  )
}

function Item({
  label,
  href,
  onClose,
}: {
  label: string
  href: string
  onClose: () => void
}) {
  return (
    <li>
      <a
        href={href}
        rel="canonical"
        onClick={onClose}
        className="block rounded py-2.5 pl-2 text-sm font-medium text-text-dark hover:brand-gradient-text"
      >
        {label}
      </a>
    </li>
  )
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between rounded py-2.5 pl-2 text-sm font-semibold text-text-dark">
          {label}
          <span className="transition-transform group-open:rotate-180">▾</span>
        </summary>
        <ul className="ml-4 mt-1 space-y-1 border-l border-brand-blue pl-3">{children}</ul>
      </details>
    </li>
  )
}
