'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useSearch } from '@/features/search/hooks'
import { typeLabel } from '@/features/search/api'
import { pathFromUrl } from '@/lib/pathFromUrl'
import type { SearchResultItem } from '@/features/search/api'

/* eslint-disable @next/next/no-img-element */

export interface SearchModalProps {
  open: boolean
  initialQuery?: string
  onClose: () => void
}

export function SearchModal({ open, initialQuery = '', onClose }: SearchModalProps) {
  const [query, setQuery] = useState(initialQuery)
  const [activeIdx, setActiveIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const { data: results = [], isFetching, isError } = useSearch(query)

  // Sync initial query when modal opens
  useEffect(() => {
    if (open) {
      setQuery(initialQuery)
      setActiveIdx(-1)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open, initialQuery])

  // Lock body scroll
  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  // Reset active index when results change
  useEffect(() => { setActiveIdx(-1) }, [results])

  const navigate = useCallback((item: SearchResultItem) => {
    const href = pathFromUrl(item.url) ?? `/${item.slug}`
    onClose()
    window.location.href = href
  }, [onClose])

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return }
    if (results.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const target = results[activeIdx] ?? results[0]
      if (target) navigate(target)
    }
  }, [results, activeIdx, navigate, onClose])

  // Scroll active item into view
  useEffect(() => {
    if (activeIdx < 0 || !listRef.current) return
    const item = listRef.current.children[activeIdx] as HTMLElement | undefined
    item?.scrollIntoView({ block: 'nearest' })
  }, [activeIdx])

  if (!open) return null

  const showResults = query.trim().length >= 2
  const showEmpty = showResults && !isFetching && !isError && results.length === 0

  return (
    <>
      <style>{`
        .srch-overlay{position:fixed;inset:0;background:rgba(0,16,60,.55);z-index:1100;display:flex;align-items:flex-start;justify-content:center;padding:5vh 1rem 2rem;}
        .srch-box{background:#fff;border-radius:1rem;box-shadow:0 20px 60px rgba(0,16,60,.25);width:100%;max-width:620px;overflow:hidden;display:flex;flex-direction:column;max-height:80vh;}
        .srch-head{display:flex;align-items:center;gap:.75rem;padding:.9rem 1.1rem;border-bottom:1px solid #e6e9f2;}
        .srch-input{flex:1;border:0;outline:none;font-size:1.05rem;color:#0a2540;background:transparent;}
        .srch-input::placeholder{color:#9aa3b5;}
        .srch-close{appearance:none;border:0;background:#f1f4fb;color:#00379d;width:34px;height:34px;border-radius:50%;font-size:1.1rem;line-height:1;cursor:pointer;flex-shrink:0;}
        .srch-body{overflow-y:auto;-webkit-overflow-scrolling:touch;}
        .srch-list{list-style:none;margin:0;padding:.4rem 0;}
        .srch-item{display:flex;align-items:flex-start;gap:.75rem;padding:.7rem 1.1rem;cursor:pointer;border-bottom:1px solid #f0f2f8;transition:background .15s;}
        .srch-item:last-child{border-bottom:0;}
        .srch-item:hover,.srch-item--active{background:#f5f7fd;}
        .srch-badge{flex-shrink:0;font-size:.65rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:2px 8px;border-radius:20px;background:#e8f0fe;color:#0031c4;margin-top:3px;white-space:nowrap;}
        .srch-title{font-size:.9rem;font-weight:600;color:#0a2540;line-height:1.25;}
        .srch-excerpt{font-size:.78rem;color:#6b7280;margin-top:2px;line-height:1.35;}
        .srch-state{display:flex;align-items:center;justify-content:center;gap:.5rem;padding:1.25rem 1rem;color:#9aa3b5;font-size:.88rem;}
        .srch-spinner{width:18px;height:18px;border:2px solid #e8f0fe;border-top-color:#0031c4;border-radius:50%;animation:srch-spin .6s linear infinite;flex-shrink:0;}
        @keyframes srch-spin{to{transform:rotate(360deg);}}
        @media(max-width:480px){.srch-overlay{padding:2vh .5rem;}.srch-box{max-height:90vh;}.srch-input{font-size:.95rem;}}
      `}</style>

      {/* Backdrop — click outside closes */}
      <div
        className="srch-overlay"
        onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
      >
        <div
          className="srch-box"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          onKeyDown={onKeyDown}
        >
          {/* Input row */}
          <div className="srch-head">
            <img
              src="/vendor/themes/edu/img/icons/icon_search.svg"
              alt=""
              width={18}
              height={18}
              style={{ opacity: .45, flexShrink: 0 }}
            />
            <input
              ref={inputRef}
              className="srch-input"
              type="text"
              placeholder="Search countries, universities, courses…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search"
              autoComplete="off"
            />
            {isFetching && <div className="srch-spinner" aria-hidden="true" />}
            <button className="srch-close" onClick={onClose} aria-label="Close search">
              ✕
            </button>
          </div>

          {/* Results body */}
          <div className="srch-body">
            {!showResults && (
              <p className="srch-state">Type at least 2 characters to search…</p>
            )}

            {isError && showResults && (
              <p className="srch-state">Search unavailable right now. Please try again.</p>
            )}

            {showEmpty && (
              <p className="srch-state">No results found for &ldquo;{query}&rdquo;</p>
            )}

            {results.length > 0 && (
              <ul className="srch-list" ref={listRef} role="listbox">
                {results.map((item, i) => (
                  <li
                    key={`${item.type}-${item.id}`}
                    className={`srch-item${i === activeIdx ? ' srch-item--active' : ''}`}
                    role="option"
                    aria-selected={i === activeIdx}
                    onMouseEnter={() => setActiveIdx(i)}
                    onMouseDown={(e) => { e.preventDefault(); navigate(item) }}
                  >
                    <span className="srch-badge">{typeLabel(item.type)}</span>
                    <div style={{ minWidth: 0 }}>
                      <div className="srch-title">{item.title}</div>
                      {item.excerpt && (
                        <div className="srch-excerpt">
                          {item.excerpt.slice(0, 100)}{item.excerpt.length > 100 ? '…' : ''}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
