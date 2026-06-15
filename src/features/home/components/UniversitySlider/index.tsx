'use client'

import { useState, useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import Link from 'next/link'
import { ROUTES } from '@/config/routes'
import { truncate, slugify } from '@/lib/utils'
import { useHomeUniversities } from '../../hooks'
import type { HomeUniversity, HomeCountry } from '../../types'

/* eslint-disable @next/next/no-img-element */

export function UniversitySlider() {
  const { data, isLoading } = useHomeUniversities()
  const [activeCountry, setActiveCountry] = useState<HomeCountry | null>(null)

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
    slidesToScroll: 1,
  })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const universities = activeCountry
    ? activeCountry.universities
    : (data?.featured_universities ?? [])

  const countries = data?.countries ?? []

  return (
    <section className="universities relative overflow-hidden py-10 md:py-14">
      {/* Title block */}
      <div className="epc-container">
        <div className="universities-wrap relative text-center">
          <Image
            src="/icons/dots-decorate--blue.svg"
            alt=""
            width={80}
            height={80}
            className="absolute -left-10 top-0 hidden opacity-40 lg:block"
          />
          <Image
            src="/icons/logo.svg"
            alt="Edu Plan Consultants"
            width={280}
            height={70}
            className="mx-auto mb-3 h-auto w-48 md:w-64"
          />
          <div className="title-line mx-auto mb-2">
            <span className="title-line-inner" />
          </div>
          <h3 className="mb-2 text-2xl font-bold uppercase text-text-dark md:text-[2.875rem]">
            THE MOST FAMOUS INSTITUTES
          </h3>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-text-medium md:text-base">
            We cooperate with the best Universities/College&apos;s around the Globe. Choose your top
            University/College and get Admission!
          </p>
        </div>

        {/* Mobile country filter */}
        {countries.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:hidden">
            <button
              onClick={() => setActiveCountry(null)}
              className={`btn-university ${!activeCountry ? 'btn-university-active' : 'btn-university-inactive'}`}
            >
              Top Universities
            </button>
            {countries.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCountry(c)}
                className={`btn-university ${activeCountry?.id === c.id ? 'btn-university-active' : 'btn-university-inactive'}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Carousel */}
      <div className="mt-6">
        {isLoading ? (
          <UniversitySkeleton />
        ) : (
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {universities.map((uni) => (
                <UniversityCard key={uni.id} university={uni} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nav + desktop country filter */}
      <div className="epc-container mt-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={scrollPrev}
                className="slider-nav-btn flex h-11 w-11 items-center justify-center"
                aria-label="Previous"
              >
                <Image src="/icons/prev-btn-blue.svg" alt="Prev" width={35} height={35} />
              </button>
              <button
                onClick={scrollNext}
                className="slider-nav-btn flex h-11 w-11 items-center justify-center"
                aria-label="Next"
              >
                <Image src="/icons/next-btn-Blue.svg" alt="Next" width={35} height={35} />
              </button>
            </div>
          </div>

          {/* Desktop country filter */}
          {countries.length > 0 && (
            <div className="hidden flex-wrap items-center gap-2 md:flex">
              <button
                onClick={() => setActiveCountry(null)}
                className={`btn-university ${!activeCountry ? 'btn-university-active' : 'btn-university-inactive'}`}
              >
                Top Universities
              </button>
              {countries.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCountry(c)}
                  className={`btn-university ${activeCountry?.id === c.id ? 'btn-university-active' : 'btn-university-inactive'}`}
                >
                  {c.name}
                </button>
              ))}
              <Link href={ROUTES.mbbsAbroad} className="btn-university btn-university-inactive">
                View All Countries
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function UniversityCard({ university }: { university: HomeUniversity }) {
  // "MBBS In Uzbekistan" → "Uzbekistan"
  const countrySlug = university.country.replace('MBBS In ', '').trim()
  const universityHref = ROUTES.university(countrySlug, slugify(university.title))

  return (
    <div className="slider-item-card mx-5 w-72 shrink-0 flex flex-col overflow-hidden bg-white">
      <div className="relative h-40 overflow-hidden">
        {university.picture ? (
          <img
            src={university.picture}
            alt={university.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gray-100" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h4 className="mb-1 text-sm font-bold text-text-dark">{university.title}</h4>

        <div className="relative mb-2 h-[0.08125rem] w-[9.525rem] bg-brand-blue">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-brand-red px-2 text-[0.625rem] font-bold uppercase text-white">
            {university.country}
          </span>
        </div>

        <p className="mb-3 flex-1 text-xs leading-relaxed text-text-medium">
          {truncate(university.description ?? '', 120)}..
        </p>

        <Link
          href={universityHref}
          className="inline-block text-xs font-semibold text-brand-blue hover:underline"
        >
          Read more →
        </Link>
      </div>
    </div>
  )
}

function UniversitySkeleton() {
  return (
    <div className="flex gap-5 overflow-hidden px-5">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="w-72 shrink-0 rounded-xl border bg-white">
          <div className="h-40 animate-pulse bg-bg-light-gray" />
          <div className="p-4">
            <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-bg-light-gray" />
            <div className="h-3 w-full animate-pulse rounded bg-bg-light-gray" />
          </div>
        </div>
      ))}
    </div>
  )
}
