'use client'

import { useState } from 'react'
import type { GalleryItem } from '@/features/gallery/data'

/* eslint-disable @next/next/no-img-element */

/** Photo grid + lightbox — port of the .row.popup-gallery block in
 *  resources/views/frontend/consultant/gallery.blade.php. */
export function PhotoGalleryGrid({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <>
      <style>{`
        .photo-stack{position:relative;width:100%;max-width:400px;margin:30px auto;height:300px;}
        .frame{position:absolute;width:100%;background:#ffffff;border-radius:12px;box-shadow:0 18px 30px rgba(0,0,0,.25);padding:14px;border:4px solid #ffffff;overflow:hidden;}
        .frame-3{height:100%;transform:rotate(-6deg);top:-10px;left:-20px;opacity:.9;z-index:1;}
        .frame-2{height:100%;transform:rotate(5deg);top:-5px;left:10px;opacity:.95;z-index:2;}
        .frame-1{position:relative;transform:rotate(0deg);background:#ffffff;z-index:3;height:100%;display:flex;flex-direction:column;}
        .image-container{position:relative;width:100%;height:320px;overflow:hidden;border-radius:8px;}
        .image-container img{width:100%;height:100%;object-fit:cover;display:block;}
        .popup-img{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:30px;height:30px;background:linear-gradient(188.21deg,#0066FF -8.5%,#00369C 51.46%,#0031C4 130.73%,#0191F6 130.74%);border-radius:50%;display:flex;align-items:center;justify-content:center;text-decoration:none;opacity:0;transition:all .3s ease;z-index:10;box-shadow:0 4px 15px rgba(0,54,156,.3);}
        .popup-img:hover{transform:translate(-50%,-50%) scale(1.1);}
        .popup-img .fa-plus{color:white;font-size:15px;text-shadow:0 1px 2px rgba(0,0,0,.2);}
        .image-container:hover .popup-img{opacity:1;}
        .image-container:hover img{filter:brightness(.9);}
        .caption{text-align:center;font-size:12px;color:#333;padding:15px 5px;font-weight:600;flex-grow:1;display:flex;align-items:center;justify-content:center;background:#fff;font-family:'Roboto',sans-serif;}
        @media (max-width:768px){.photo-stack{margin:20px auto;height:350px;}.image-container{height:270px;}.caption{font-size:14px;}}
        @media (hover:none) and (pointer:coarse){.popup-img{opacity:1;}}
      `}</style>

      <div className="row popup-gallery" data-masonry='{"percentPosition": true }'>
        {items.map((item) => (
          <div key={item.id} className="col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4">
            <div className="photo-stack">
              <div className="frame frame-3" />
              <div className="frame frame-2" />
              <div className="frame frame-1">
                <div className="image-container">
                  <img src={item.description} alt={item.title} />
                  <a
                    className="popup-img"
                    href={item.description}
                    title={item.title}
                    onClick={(e) => {
                      e.preventDefault()
                      setOpen(item.description)
                    }}
                  >
                    <i className="fa fa-plus" />
                  </a>
                </div>
                <div className="caption">{item.title}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div
          onClick={() => setOpen(null)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,.85)', zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}
        >
          <img src={open} alt="" style={{ maxHeight: '90vh', maxWidth: '90vw' }} />
        </div>
      )}
    </>
  )
}
