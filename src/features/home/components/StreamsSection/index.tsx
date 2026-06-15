import Image from 'next/image'
import Link from 'next/link'
import { ROUTES } from '@/config/routes'
import type { HomeStream } from '@/features/streams/hooks'

interface StreamsSectionProps {
  streams: HomeStream[]
}

export function StreamsSection({ streams }: StreamsSectionProps) {
  if (!streams.length) return null

  return (
    <section className="courses relative overflow-hidden py-12 md:py-16">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{ backgroundImage: 'url(/images/courses_section_bg.png)' }}
        aria-hidden="true"
      />

      <div className="epc-container relative">
        <div className="mb-8 text-center">
          <h3 className="mb-2 text-2xl font-bold uppercase text-text-dark md:text-[2.875rem]">
            EXPLORE COURSES
          </h3>
          <div className="title-line mx-auto mb-2">
            <span className="title-line-inner" />
          </div>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-text-medium md:text-base">
            Choose from a wide range of undergraduate and postgraduate programmes across multiple
            disciplines. Study in India or Abroad with expert guidance.
          </p>
          <div className="title-line mx-auto mt-2">
            <span className="title-line-inner" />
          </div>
        </div>

        <div className="universities_head_list grid grid-cols-2 justify-center gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {streams.map((stream) => (
            <StreamCard key={stream.id} stream={stream} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StreamCard({ stream }: { stream: HomeStream }) {
  const bgSrc = stream.hero_img ?? '/images/innerbanner1.jpg'

  return (
    <Link
      href={ROUTES.stream(stream.name)}
      className="universities_item group block overflow-hidden rounded-xl shadow transition-shadow hover:shadow-lg"
    >
      <div className="container_thumbnail relative aspect-[1.6] overflow-hidden">
        <Image
          src={bgSrc}
          alt={`${stream.name} courses`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center px-2">
          <span className="text-center text-sm font-bold uppercase text-white">{stream.name}</span>
        </div>
      </div>
    </Link>
  )
}
