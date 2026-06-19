'use client'

/* eslint-disable @next/next/no-img-element */

/**
 * 1:1 port of resources/views/frontend/element/quicksidenav.blade.php
 * Right rail shown on every /page/{slug} CMS page.
 */

const slug = (s: string) => s.replace(/\s+/g, '-')

const TOP_UNIS_BY_COUNTRY: { country: string; unis: { title: string; picture: string }[] }[] = [
  {
    country: 'MBBS In Russia',
    unis: [
      { title: 'Sechenov University',         picture: '/images/innerbanner4.jpg' },
      { title: 'Kazan Federal University',    picture: '/images/innerbanner5.jpg' },
      { title: 'Perm State Medical University',picture: '/images/innerbanner10.jpg' },
    ],
  },
  {
    country: 'MBBS In Uzbekistan',
    unis: [
      { title: 'Tashkent Medical Academy',          picture: '/images/innerbanner11.jpg' },
      { title: 'Samarkand State Medical University',picture: '/images/innerbanner12.jpg' },
    ],
  },
  {
    country: 'MBBS In Georgia',
    unis: [
      { title: 'Tbilisi State Medical University', picture: '/images/innerbanner13.jpg' },
    ],
  },
]

/** Quick-nav labels are the same hardcoded strings from quicksidenav.blade.php.
 *  Slugs come from production DB names (str_replace ' ' → '-'). */
const QUICK_NAV = [
  { label: 'Career Counselling',     slug: 'CAREER-COUNSELLING' },
  { label: 'University selection',   slug: 'UNIVERSITY-SELECTION' },
  { label: 'Admission Guidance',     slug: 'ADMISSION-GUIDANCE' },
  { label: 'Finance Assistance',     slug: 'FINANCE-ASSISTANCE' },
  { label: 'Scholarships Guidance',  slug: 'SCHOLARSHIPS-GUIDANCE' },
  { label: 'Traveling Assistance',   slug: 'TRAVEL-ASSISTANCE' },
  { label: 'Pre Depature Guidance',  slug: 'PRE-DEPATURE-GUIDANCE' },
  { label: 'Visa Assistance',        slug: 'VISA-ASSISTANCE' },
]

export function QuickSideNav() {
  return (
    <div className="forms-wrap" style={{ position: 'sticky', top: 150, display: 'block' }}>
      <style>{`
        @keyframes seamlessScroll{0%{transform:translateY(0);}100%{transform:translateY(-50%);}}
        .scroll-container{height:400px;overflow:hidden;position:relative;}
        .scroll-content{animation:seamlessScroll 20s linear infinite;animation-play-state:running;}
        .scroll-content:hover{animation-play-state:paused;}
        .scroll-container::before,.scroll-container::after{content:'';position:absolute;left:0;right:0;height:20px;z-index:2;pointer-events:none;}
        .scroll-container::before{top:0;background:linear-gradient(to bottom,white,transparent);}
        .scroll-container::after{bottom:0;background:linear-gradient(to top,white,transparent);}
      `}</style>

      <div style={{ marginBottom: '1rem' }}>
        <form action="#" className="admission-form" style={{ padding: 0 }}>
          <h3 style={{
            background: 'red', color: 'white',
            borderTopLeftRadius: 10, borderTopRightRadius: 10,
            textAlign: 'center', padding: 5, margin: 0,
          }}>
            TOP MBBS COLLEGES/UNIVERSITIES
          </h3>
          <ul className="admission-form__list" style={{ paddingLeft: 10, paddingRight: 10, margin: 0 }}>
            <li style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <div id="scrolling-container" className="scroll-container">
                <div id="marquee-content" className="scroll-content">
                  {[...TOP_UNIS_BY_COUNTRY, ...TOP_UNIS_BY_COUNTRY].map((c, ci) => (
                    <div key={`${c.country}-${ci}`} style={{ margin: '15px 0' }}>
                      <h4 style={{ color: 'red', margin: '10px 0 5px 0' }}>{c.country}</h4>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {c.unis.map((u) => (
                          <li
                            key={u.title}
                            className="admission-form__item"
                            style={{ overflow: 'hidden', padding: '8px 0' }}
                          >
                            <a
                              rel="canonical"
                              href={`/${slug(c.country)}/${slug(u.title)}`}
                            >
                              <div style={{ float: 'left', marginRight: 10 }}>
                                <img
                                  src={u.picture}
                                  alt={u.title}
                                  style={{ width: 70, height: 60, objectFit: 'cover' }}
                                />
                              </div>
                              <div style={{ marginTop: 8 }}>
                                <b>{u.title}</b>
                              </div>
                              <div style={{ clear: 'both' }} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          </ul>
        </form>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <form action="#" className="admission-form">
          <h3 className="admission-form__header">QUICK NAVIGATION</h3>
          <ul className="admission-form__list">
            {QUICK_NAV.map((n) => (
              <li key={n.slug} className="admission-form__item">
                <a className="admission-form__link" rel="canonical" href={`/${n.slug.toLowerCase()}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </form>
      </div>

      <div role="form" className="wpcf7" lang="ru-RU" dir="ltr">
        <form className="wpcf7-form init" onSubmit={(e) => e.preventDefault()}>
          <div className="form__header2 form__header3 test">
            <br />
            <h3 className="admission-form__header form__header3 form-spacing">COMPLETE THE FORM</h3>
            <p className="admission-form__subtitle form__text3">
              Fill in the online application form to apply right now!
            </p>
            <input type="hidden" name="type" defaultValue="admission-process" />
            <input type="text" name="name" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Full Name" required />
            <input type="email" name="email" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text wpcf7-email admission-form__input" placeholder="Your Email" required />
            <input type="text" name="tnumber" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Your phone" required />
            <input type="text" name="course" defaultValue="" size={40} className="wpcf7-form-control wpcf7-text admission-form__input" placeholder="Your Course" required />
            <input type="submit" value="Send" className="wpcf7-form-control has-spinner wpcf7-submit btn btn--submit admission-form__btn" />
          </div>
        </form>
      </div>
    </div>
  )
}
