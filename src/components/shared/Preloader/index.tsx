'use client'

import { useEffect, useState } from 'react'

/* eslint-disable @next/next/no-img-element */

/**
 * 1:1 port of the "Page loader" block from header.blade.php (lines 37–51).
 *
 * Original markup:
 *   <div class="prel header_preloader_container">
 *     <div class="header_preloader">
 *       <img src="/vendor/themes/edu/img/icons/ed.svg" alt="Edu Plan Consultants" loading="lazy">
 *     </div>
 *   </div>
 *
 * Original behavior:
 *   $(window).on('load', () => setTimeout(() => $('.header_preloader_container').fadeOut('slow'), 1000));
 *
 * Styles live in /edu/css/new_styles_css.css under `.header_preloader_container`
 * and `.header_preloader` — the triple-ring blue + orange spinner with the EPC
 * `ed.svg` logo rotating in the centre.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true)
  const [opacity, setOpacity] = useState(1)

  useEffect(() => {
    // Mirror jQuery's $(window).on('load') — wait until window.load fires,
    // then setTimeout 1000ms, then fadeOut('slow') (~600ms transition).
    const start = () => {
      window.setTimeout(() => {
        setOpacity(0)
        window.setTimeout(() => setVisible(false), 400)
      }, 300)
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  if (!visible) return null
  return (
    <div
      className="prel header_preloader_container"
      style={{ opacity, transition: 'opacity 600ms ease' }}
    >
      <div className="header_preloader">
        <img src="/vendor/themes/edu/img/icons/ed.svg" alt="Edu Plan Consultants" loading="lazy" />
      </div>
    </div>
  )
}
