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
 * NEET UG desktop navbar dropdown — a cascading hover flyout matching the rest
 * of the navbar. NEET UG → Year → (year pages + "State Wise Institutes & Fee")
 * → States/Regions → Category pages. All links use the API's `frontend_url`.
 */
export function NeetUgMenu() {
  const { data: years } = useNeetUgYears()
  const { data: states } = useNeetUgStates()
  const { data: categoryPages } = useNeetUgStateContentPages()

  const yearGroups = years ?? []
  const newestYearUrl = yearGroups[0]?.year.frontend_url ?? '#'

  return (
    <li className="header__item">
      <a href={newestYearUrl} rel="canonical" className="header__link speech-text">
        NEET UG
      </a>
      <div className="hover-items">
        <ul className="hover-items__list">
          {yearGroups.map((group) => {
            const { states: normalStates, specialRegions } = statesForYear(
              states ?? [],
              group.year.id,
            )
            const allStates = [...normalStates, ...specialRegions]
            return (
              <li key={group.year.id} className="subitem has-child">
                <a
                  href={group.year.frontend_url}
                  rel="canonical"
                  className="subitem-link speech-text"
                >
                  {group.year.year}
                </a>
                <div className="hover-items">
                  <ul className="hover-items__list">
                    {group.pages.map((page) => (
                      <li key={page.id} className="subitem">
                        <a
                          href={page.frontend_url}
                          rel="canonical"
                          className="subitem-link speech-text"
                        >
                          {page.title}
                        </a>
                      </li>
                    ))}

                    {allStates.length > 0 && (
                      <li className="subitem has-child">
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="subitem-link speech-text"
                        >
                          {STATE_WISE_LABEL}
                        </a>
                        <div className="hover-items">
                          <ul className="hover-items__list neet-ug-states-list">
                            {allStates.map((state) => (
                              <StateItem
                                key={state.slug}
                                state={state}
                                basePath={group.year.slug}
                                categories={categoriesForState(
                                  categoryPages ?? [],
                                  state.id,
                                )}
                              />
                            ))}
                          </ul>
                        </div>
                      </li>
                    )}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </li>
  )
}

/** A state row; if it has category pages they render inline beneath it. */
function StateItem({
  state,
  basePath,
  categories,
}: {
  state: NeetUgState
  basePath: string
  categories: NeetUgCategoryPage[]
}) {
  const stateHref = neetUgStateUrl(basePath, state.slug)
  if (categories.length === 0) {
    return (
      <li className="subitem">
        <a href={stateHref} rel="canonical" className="subitem-link speech-text">
          {state.title}
        </a>
      </li>
    )
  }
  return (
    <li className="subitem" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
      <a href={stateHref} rel="canonical" className="subitem-link speech-text">
        {state.title}
      </a>
      <ul className="neet-ug-cats">
        {categories.map((c) => (
          <li key={c.id} style={{ padding: '2px 0' }}>
            <a
              href={neetUgContentUrl(basePath, state.slug, c.slug)}
              rel="canonical"
              className="subitem-link speech-text"
            >
              {c.category_label}
            </a>
          </li>
        ))}
      </ul>
    </li>
  )
}
