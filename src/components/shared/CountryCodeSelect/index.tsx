'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState } from 'react'
import { useCountryCodes } from '@/hooks/useCountryCodes'
import { FALLBACK_COUNTRY_CODES } from '@/lib/country-codes-api'

interface Props {
  /** Selected dial code, e.g. "+91" */
  value: string
  onChange: (dialCode: string) => void
  /** Width of the trigger button */
  width?: number | string
  /** Match the height of the adjacent input */
  height?: number | string
  /** Extra styles for the trigger button (border-radius, font-size, etc.) */
  buttonStyle?: React.CSSProperties
}

export function CountryCodeSelect({ value, onChange, width, height, buttonStyle }: Props) {
  const { data } = useCountryCodes()
  const countries = data && data.length ? data : FALLBACK_COUNTRY_CODES

  const [open, setOpen] = useState(false)
  const [dropUp, setDropUp] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const selected = useMemo(
    () => countries.find((c) => c.dialCode === value),
    [countries, value],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return countries
    return countries.filter(
      (c) => c.name.toLowerCase().includes(q) || c.dialCode.includes(q),
    )
  }, [countries, query])

  const flagUrl = (iso2: string) => `https://flagcdn.com/w40/${iso2.toLowerCase()}.png`

  useEffect(() => {
    if (!open) return

    // decide whether to open upward (when there is little room below)
    const r = rootRef.current?.getBoundingClientRect()
    if (r) {
      const spaceBelow = window.innerHeight - r.bottom
      setDropUp(spaceBelow < 300 && r.top > spaceBelow)
    }

    const focusT = setTimeout(() => searchRef.current?.focus({ preventScroll: true }), 0)
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(focusT)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="ccs" style={{ position: 'relative', flexShrink: 0 }}>
      <button
        type="button"
        className="ccs__btn"
        style={{ width, height, ...buttonStyle }}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={selected ? `${selected.name} (${selected.dialCode})` : 'Select country code'}
      >
        {selected ? (
          <img
            className="ccs__flagimg"
            src={flagUrl(selected.iso2)}
            alt=""
            onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
          />
        ) : (
          <span className="ccs__flag">🌐</span>
        )}
        <span className="ccs__code">{value}</span>
        <span className="ccs__caret" aria-hidden>▾</span>
      </button>

      {open && (
        <div className={`ccs__panel${dropUp ? ' ccs__panel--up' : ''}`} role="listbox">
          <input
            ref={searchRef}
            className="ccs__search"
            placeholder="Search country or code…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <ul className="ccs__list">
            {filtered.map((c) => (
              <li key={c.iso2}>
                <button
                  type="button"
                  className={`ccs__item${c.dialCode === value ? ' is-active' : ''}`}
                  onClick={() => {
                    onChange(c.dialCode)
                    setOpen(false)
                    setQuery('')
                  }}
                >
                  <img
                    className="ccs__flagimg"
                    src={flagUrl(c.iso2)}
                    alt=""
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
                  />
                  <span className="ccs__name">{c.name}</span>
                  <span className="ccs__dial">{c.dialCode}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && <li className="ccs__empty">No match</li>}
          </ul>
        </div>
      )}

      <style>{CCS_CSS}</style>
    </div>
  )
}

const CCS_CSS = `
.ccs__btn {
  display: inline-flex; align-items: center; gap: 4px;
  cursor: pointer; background: #fff; color: #333;
  border: 1px solid #d9d9d9; border-radius: 1.875rem;
  padding: 0 8px; min-height: 34px; line-height: 1;
  font-size: 13px; white-space: nowrap; box-sizing: border-box;
}
.ccs__btn:hover { border-color: #b9b9b9; }
.ccs__flag { font-size: 15px; line-height: 1; }
.ccs__flagimg {
  width: 21px; height: 15px; object-fit: cover; flex-shrink: 0;
  border-radius: 2px; box-shadow: 0 0 0 1px rgba(0,0,0,.08); display: block;
}
.ccs__code { font-weight: 500; }
.ccs__caret { font-size: 10px; color: #888; margin-left: 1px; }
.ccs__panel {
  position: absolute; z-index: 99999; top: calc(100% + 4px); left: 0;
  width: 280px; max-width: 86vw; background: #fff;
  border: 1px solid #e3e3e3; border-radius: 10px;
  box-shadow: 0 12px 34px rgba(0,0,0,.18); overflow: hidden;
  display: flex; flex-direction: column;
}
.ccs__panel--up { top: auto; bottom: calc(100% + 4px); }
.ccs__search {
  width: 100%; border: none; border-bottom: 1px solid #eee;
  padding: 11px 12px; font-size: 13px; outline: none; color: #222;
  box-sizing: border-box; flex-shrink: 0;
}
.ccs__list { list-style: none; margin: 0; padding: 4px; max-height: 300px; overflow-y: auto; }
.ccs__item {
  display: flex; align-items: center; gap: 8px; width: 100%;
  background: none; border: none; padding: 9px 10px; border-radius: 6px;
  cursor: pointer; font-size: 13px; text-align: left; color: #333;
}
.ccs__item:hover { background: #f2f5ff; }
.ccs__item.is-active { background: #e8efff; font-weight: 600; }
.ccs__name { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ccs__dial { color: #666; font-variant-numeric: tabular-nums; }
.ccs__empty { padding: 12px; text-align: center; color: #999; font-size: 13px; }
`
