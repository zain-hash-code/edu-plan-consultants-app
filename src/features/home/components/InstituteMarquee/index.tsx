'use client'

import { useTopUniversityLogos } from '../../hooks'
import type { TopUniversityLogo } from '../../services'

/* eslint-disable @next/next/no-img-element */

function MarqueeSkeleton() {
  return (
    <section style={{ padding: '2rem 0', overflow: 'hidden' }}>
      <div className="container">
        <div className="title-block">
          <h3 className="title-block__header">THE MOST FAMOUS INSTITUTES</h3>
          <div className="line"><span className="line-circle" /></div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 32, overflow: 'hidden', marginTop: 24 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            style={{
              flexShrink: 0,
              width: 140,
              height: 80,
              borderRadius: 8,
              background: '#e0e0e0',
              animation: 'pulse 1.5s ease-in-out infinite',
            }}
          />
        ))}
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    </section>
  )
}

function LogoCard({ uni }: { uni: TopUniversityLogo }) {
  return (
    <div className="inst-logo-card">
      {uni.logo ? (
        <img src={uni.logo} alt={uni.title} loading="lazy" title={uni.title} />
      ) : (
        <span className="inst-logo-fallback">{uni.title.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  )
}

export function InstituteMarquee() {
  const { data: unis = [], isLoading } = useTopUniversityLogos()

  if (isLoading) return <MarqueeSkeleton />
  if (unis.length === 0) return null

  return (
    <section style={{ padding: '2rem 0 2.5rem', overflow: 'hidden' }}>
      <style>{`
        .inst-marquee{display:flex;overflow:hidden;gap:32px;}
        .inst-marquee_group{display:flex;gap:32px;min-width:max-content;animation:instscroll 80s linear infinite;}
        .inst-marquee:hover .inst-marquee_group{animation-play-state:paused;}
        @keyframes instscroll{from{transform:translateX(0);}to{transform:translateX(-100%);}}
        .inst-logo-card{flex-shrink:0;display:flex;align-items:center;justify-content:center;width:160px;height:90px;padding:12px;border:1px solid #e5e7eb;border-radius:10px;background:#fff;box-shadow:0 2px 8px rgba(0,0,16,.06);}
        .inst-logo-card img{max-width:100%;max-height:66px;object-fit:contain;}
        .inst-logo-fallback{font-size:1.4rem;font-weight:800;color:#0031C4;letter-spacing:2px;}
        @media(max-width:768px){.inst-logo-card{width:120px;height:70px;padding:8px;}.inst-logo-card img{max-height:50px;}}
      `}</style>

      <div className="container">
        <div className="title-block">
          <div className="line"><span className="line-circle" /></div>
          <h3 className="title-block__header">THE MOST FAMOUS INSTITUTES</h3>
          <p className="title-block__info">
            We work with leading universities and medical colleges worldwide.
          </p>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <div className="inst-marquee">
          <div className="inst-marquee_group">
            {unis.map((u) => <LogoCard key={`a-${u.id}`} uni={u} />)}
          </div>
          <div className="inst-marquee_group" aria-hidden="true">
            {unis.map((u) => <LogoCard key={`b-${u.id}`} uni={u} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
