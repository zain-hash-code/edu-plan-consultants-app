'use client'

/* eslint-disable @next/next/no-img-element */

import { useVisaSuccessStories } from '../../hooks'
import type { VisaSuccessStory } from '../../types'

/** 1:1 port of resources/views/frontend/element/visascroll.blade.php */

function VisaSkeleton() {
  return (
    <section className="gallery">
      <div className="container">
        <div className="title-block">
          <h3 className="title-block__header">Success Stories</h3>
          <div className="line"><span className="line-circle" /></div>
        </div>
      </div>
      <div className="container-fluid">
        <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
        {[0, 1].map((row) => (
          <div key={row} style={{ display: 'flex', gap: 24, overflow: 'hidden', marginBottom: row === 0 ? 0 : 24, marginTop: row === 0 ? 0 : 24 }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} style={{ flexShrink: 0, width: row === 0 ? 310 : 150, height: row === 0 ? 200 : 220, borderRadius: 8, background: '#e0e0e0', animation: 'pulse 1.5s ease-in-out infinite', border: '4px solid #cdd8ef' }} />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export function VisaScroll() {
  const { data: stories = [], isLoading } = useVisaSuccessStories()

  if (isLoading) return <VisaSkeleton />

  const row1 = stories.filter((s) => s.orientation === 'landscape')
  const row2 = stories.filter((s) => s.orientation === 'portrait')

  return (
    <section className="gallery">
      <div className="container">
        <div className="title-block">
          <h3 className="title-block__header">Success Stories</h3>
          <div className="line"><span className="line-circle" /></div>
          <p className="title-block__info">
            See our successful students who achieved overseas admissions and visas through Edu Plan Consultants..
          </p>
          <div className="line"><span className="line-circle" /></div>
        </div>
      </div>

      <div className="container-fluid">
        <style>{`
          :root{--gap:40px;--speed:35s;}
          .visa-marquee{display:flex;overflow:hidden;gap:var(--gap);}
          .visa-marquee_group{display:flex;gap:var(--gap);min-width:max-content;animation:visascroll var(--speed) linear infinite;}
          .visa-marquee:hover .visa-marquee_group{animation-play-state:paused;}
          .visa-marquee-reverse .visa-marquee_group{animation-direction:reverse;}
          @keyframes visascroll{from{transform:translateX(0);}to{transform:translateX(-100%);}}
          .visa-card{position:relative;display:inline-block;}
          .visa-imgbox{width:310px;}
          .visa-card.small .visa-imgbox{width:150px;}
          .visa-imgbox img{width:100%;height:auto;display:block;object-fit:contain;background:transparent;border:4px solid #00379d;outline-offset:-9px;border-radius:8px;}
          .visa-country{position:absolute;right:-16px;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;background:linear-gradient(181.56deg,red -8.5%,#ce0000 51.46%,red 130.73%,#ce0000 130.74%);color:#fff;font-weight:800;font-size:15px;letter-spacing:1px;padding:14px 8px;border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.35);}
          @media (max-width:768px){:root{--gap:20px;--speed:25s;}.visa-imgbox{width:230px;}.visa-card.small .visa-imgbox{width:110px;}.visa-country{font-size:12px;right:-14px;padding:10px 6px;}}
          .visa-marquee-reverse .visa-card.small .visa-imgbox{width:270px;height:auto;display:flex;justify-content:center;}
          .visa-marquee-reverse .visa-card.small img{width:100%;height:100%;object-fit:contain;}
          .visa-marquee-reverse{margin-top:30px;}
        `}</style>

        <article className="visa-wrapper">
          {row1.length > 0 && (
            <div className="visa-marquee">
              <div className="visa-marquee_group">
                {row1.map((v) => (
                  <VisaCard key={`r1a-${v.id}`} story={v} />
                ))}
              </div>
              <div className="visa-marquee_group" aria-hidden="true">
                {row1.map((v) => (
                  <VisaCard key={`r1b-${v.id}`} story={v} />
                ))}
              </div>
            </div>
          )}

          {row2.length > 0 && (
            <div className="visa-marquee visa-marquee-reverse">
              <div className="visa-marquee_group">
                {row2.map((v) => (
                  <VisaCard key={`r2a-${v.id}`} story={v} small />
                ))}
              </div>
              <div className="visa-marquee_group" aria-hidden="true">
                {row2.map((v) => (
                  <VisaCard key={`r2b-${v.id}`} story={v} small />
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  )
}

function VisaCard({ story, small }: { story: VisaSuccessStory; small?: boolean }) {
  return (
    <div className={`visa-card${small ? ' small' : ''}`}>
      <div className="visa-imgbox">
        {story.visaCopy && <img src={story.visaCopy} alt={`Visa - ${story.country}`} loading="lazy" />}
      </div>
      <span className="visa-country">{story.country.toUpperCase()}</span>
    </div>
  )
}
