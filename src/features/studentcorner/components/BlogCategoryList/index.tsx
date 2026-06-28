'use client'

import { useBlogsByCategory } from '@/features/studentcorner/hooks'
import { InnerPageShell } from '@/components/shared/InnerPageShell'
import { QuickSideNav } from '@/features/pages/components/QuickSideNav'
import type { ScholarshipBlog } from '@/features/studentcorner/types'

/* eslint-disable @next/next/no-img-element */

const CSS = `
@keyframes sc-pulse { 0%,100%{opacity:1} 50%{opacity:.45} }
.sc-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  padding: 0.25rem 0 1.5rem;
}
.sc-card {
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 3px 18px rgba(0,16,60,.09);
  border: 1px solid #eef0f8;
  display: flex;
  flex-direction: column;
  transition: transform .2s, box-shadow .2s;
}
.sc-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 28px rgba(0,16,60,.14);
}
.sc-card__img {
  width: 100%; height: 160px; object-fit: cover; display: block;
}
.sc-card__placeholder {
  width: 100%; height: 160px;
  background: linear-gradient(135deg, #e8f0fe 0%, #c7d7fc 100%);
  display: flex; align-items: center; justify-content: center;
}
.sc-card__placeholder img { width: 64px; opacity: .18; }
.sc-card__body {
  padding: .9rem 1rem 1rem;
  display: flex; flex-direction: column; gap: .45rem; flex: 1;
}
.sc-card__title {
  font-size: .92rem; font-weight: 700; color: #0a2540;
  line-height: 1.35; margin: 0;
  display: -webkit-box; -webkit-line-clamp: 2;
  -webkit-box-orient: vertical; overflow: hidden;
}
.sc-card__meta {
  display: flex; align-items: center; gap: .5rem;
  font-size: .72rem; color: #8a93a6; flex-wrap: wrap;
}
.sc-card__meta-dot { width: 3px; height: 3px; border-radius: 50%; background: #ccc; }
.sc-card__cta {
  display: inline-block; margin-top: auto; padding-top: .6rem;
  font-size: .78rem; font-weight: 700; color: #0031C4;
  text-decoration: none; letter-spacing: .01em;
}
.sc-card__cta:hover { color: #e30613; }

/* Skeleton */
.sc-skel__img  { height: 160px; background: #e8ecf4; animation: sc-pulse 1.5s ease-in-out infinite; }
.sc-skel__line { height: 13px; border-radius: 6px; background: #e0e3ee; animation: sc-pulse 1.5s ease-in-out infinite; margin-bottom: 6px; }

/* Empty / error */
.sc-empty {
  grid-column: 1/-1; text-align: center;
  padding: 3rem 1rem; color: #8a93a6;
}
.sc-empty__icon { font-size: 2.5rem; margin-bottom: .75rem; }
.sc-empty__title { font-size: 1.05rem; font-weight: 600; color: #4b5563; margin-bottom: .35rem; }
.sc-empty__sub { font-size: .85rem; }

@media (max-width: 991px) {
  .sc-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 575px) {
  .sc-grid { grid-template-columns: 1fr; gap: 1rem; }
  .sc-card__img, .sc-card__placeholder { height: 140px; }
}
`

function fmt(dateStr: string | null): string {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

function SkeletonCard() {
  return (
    <div className="sc-card">
      <div className="sc-skel__img" />
      <div className="sc-card__body">
        <div className="sc-skel__line" style={{ width: '90%' }} />
        <div className="sc-skel__line" style={{ width: '65%' }} />
        <div className="sc-skel__line" style={{ width: '40%', marginTop: 4 }} />
      </div>
    </div>
  )
}

function BlogCard({ blog, category }: { blog: ScholarshipBlog; category: string }) {
  const href = `/${category}/${blog.slug}`
  const date = fmt(blog.published_at ?? blog.updated_at)

  return (
    <div className="sc-card">
      {blog.social_featuredimg ? (
        <img
          src={blog.social_featuredimg}
          alt={blog.title}
          className="sc-card__img"
          loading="lazy"
        />
      ) : (
        <div className="sc-card__placeholder">
          <img src="/vendor/themes/edu/img/icons/logo.svg" alt="" />
        </div>
      )}

      <div className="sc-card__body">
        <h3 className="sc-card__title">{blog.title}</h3>

        <div className="sc-card__meta">
          {blog.publishedby && (
            <>
              <span>By {blog.publishedby}</span>
              {date && <span className="sc-card__meta-dot" />}
            </>
          )}
          {date && <span>{date}</span>}
        </div>

        <a href={href} className="sc-card__cta" rel="canonical">
          Read More →
        </a>
      </div>
    </div>
  )
}

interface Props {
  category: string
  title: string
  pageBg?: string
}

export function BlogCategoryList({ category, title, pageBg = '/images/innerbanner1.jpg' }: Props) {
  const { data: blogs, isLoading, isError } = useBlogsByCategory(category)

  return (
    <InnerPageShell title={title} pageBg={pageBg}>
      <style>{CSS}</style>
      <img
        src="/vendor/themes/edu/img/icons/arrow-decorate.svg"
        alt=""
        width={216}
        height={322}
        loading="lazy"
        className="arrow-decorate-right"
      />

      <div className="container">
        <div className="about-content" style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
          <div className="about" style={{ flex: 1, minWidth: 0 }}>
            <div className="title-block">
              <h1 className="title-block__header">{title}</h1>
              <div className="line"><span className="line-circle" /></div>
            </div>

            <div className="sc-grid">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              ) : isError ? (
                <div className="sc-empty">
                  <div className="sc-empty__icon">⚠️</div>
                  <p className="sc-empty__title">Unable to load content</p>
                  <p className="sc-empty__sub">Please try again later.</p>
                </div>
              ) : !blogs || blogs.length === 0 ? (
                <div className="sc-empty">
                  <div className="sc-empty__icon">📄</div>
                  <p className="sc-empty__title">No posts available yet</p>
                  <p className="sc-empty__sub">Check back soon for updates.</p>
                </div>
              ) : (
                blogs.map((blog) => <BlogCard key={blog.id} blog={blog} category={category} />)
              )}
            </div>
          </div>

          <div>
            <QuickSideNav />
          </div>
        </div>
      </div>
    </InnerPageShell>
  )
}
