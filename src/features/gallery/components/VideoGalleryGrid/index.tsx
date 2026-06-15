'use client'

import { useState } from 'react'
import type { GalleryItem } from '@/features/gallery/data'

/* eslint-disable @next/next/no-img-element */

const extractYouTubeId = (url: string): string | null => {
  const m = url.match(/(?:watch\?v=|youtu\.be\/|embed\/)([\w-]+)/)
  return m ? m[1] : null
}

/** Video grid — port of the @else branch in gallery.blade.php. */
export function VideoGalleryGrid({ items }: { items: GalleryItem[] }) {
  const [playing, setPlaying] = useState<string | null>(null)

  return (
    <>
      <div className="row popup-gallery" data-masonry='{"percentPosition": true }'>
        {items.map((item) => {
          const ytId = extractYouTubeId(item.description)
          const thumb = ytId ? `https://img.youtube.com/vi/${ytId}/sddefault.jpg` : ''
          return (
            <div key={item.id} className="col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4">
              <div
                className="gallery-item"
                style={{
                  boxShadow: 'rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px',
                  backgroundColor: 'black',
                  position: 'relative',
                  borderRadius: 8,
                  marginBottom: '1rem',
                  cursor: 'pointer',
                }}
                onClick={() => setPlaying(ytId)}
              >
                <img
                  style={{ width: '100%', height: 225, objectFit: 'cover' }}
                  src={thumb}
                  alt="Edu Plan Consultants-Videos"
                />
                <a
                  className="popup-youtube"
                  href={item.description}
                  onClick={(e) => {
                    e.preventDefault()
                    setPlaying(ytId)
                  }}
                  style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 60, height: 60, borderRadius: '50%',
                    background: 'rgba(255,0,0,0.85)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontSize: 24, textDecoration: 'none',
                  }}
                  aria-label="Play"
                >
                  <i className="fa fa-play" aria-hidden="true" />
                </a>
                <p style={{ textAlign: 'center', paddingBottom: 3, color: 'white', margin: 0 }}>
                  {item.title}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {playing && (
        <div
          onClick={() => setPlaying(null)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,.85)', zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <iframe
            width="800"
            height="450"
            src={`https://www.youtube.com/embed/${playing}?autoplay=1`}
            title="YouTube video player"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            style={{ maxWidth: '90vw', maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
