import Image from 'next/image'
import Link from 'next/link'
import { ROUTES } from '@/config/routes'

export function BenefitsSection() {

  return (
    <section className="benefits relative overflow-hidden py-12 md:py-16">
      {/* Decorations */}
      <Image
        src="/icons/arrow-decorate.svg"
        alt=""
        width={160}
        height={200}
        className="absolute left-0 top-0 hidden opacity-10 lg:block"
      />
      <Image
        src="/icons/dots-decorate--blue.svg"
        alt=""
        width={80}
        height={80}
        className="absolute right-0 top-0 hidden opacity-20 lg:block"
      />

      <div className="epc-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
          {/* Left: text + stats */}
          <div className="flex-1">
            {/* Title */}
            <div className="mb-6">
              <h3 className="mb-2 text-2xl font-bold capitalize text-text-dark md:text-[2.875rem]">
                why choose Edu Plan Consultants
              </h3>
              <div className="title-line">
                <span className="title-line-inner" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-text-medium md:text-base">
                Edu Plan Consultants has an outstanding reputation for its dedicated guidance and
                support of students in their dreams and ambition to study in India and Abroad.
                Edu Plan Consultants guide you through every step of the Admission Process,
                including getting an Invitation Letter and VISA.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="mb-8 flex flex-wrap gap-3">
              <Link
                href={ROUTES.page('Career-Counselling')}
                className="min-h-[44px] rounded-md bg-brand-blue px-6 py-3 text-sm font-semibold text-white hover:bg-brand-blue-mid"
              >
                Counselling
              </Link>
              <Link
                href={ROUTES.page('Who-We-Are')}
                className="min-h-[44px] rounded-md border border-brand-blue px-6 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-blue hover:text-white"
              >
                More Details →
              </Link>
            </div>

            {/* Stats counter */}
            <div className="flex flex-wrap gap-6">
              <StatItem number="22 k+" label="Students" />
              <StatItem number="870+" label="Courses" />
              <StatItem number="28k+" label="Partners" />
            </div>
          </div>

          {/* Right: image + benefits grid */}
          <div className="flex-1">
            {/* Benefits girl image */}
            <div className="relative mb-6 flex justify-center">
              <Image
                src="/icons/thinking_girl_benefits.png"
                alt="Edu Plan Consultants Admission Manager"
                width={300}
                height={350}
                className="h-auto max-h-[350px] w-auto"
              />
              {/* "Admission manager" bubble */}
              <div className="absolute bottom-4 right-4 flex items-center gap-3 rounded-xl bg-white p-3 shadow-lg">
                <div className="h-10 w-10 rounded-full bg-brand-blue" />
                <div>
                  <p className="text-xs font-semibold text-text-dark">Admission manager</p>
                  <p className="text-xs text-text-medium">How may I help you?</p>
                </div>
              </div>
            </div>

            {/* Benefits icons grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <BenefitItem icon="/icons/benefits-icon-1.svg" text="ENGLISH MEDIUM OF INSTRUCTION" />
              <BenefitItem icon="/icons/benefits-icon-2.svg" text="EASY ADMISSION PROCESS" />
              <BenefitItem icon="/icons/benefits-icon-3.svg" text="AFFORDABLE FEES" />
              <BenefitItem icon="/icons/benefits-icon-4.svg" text="EUROPEAN LEVEL OF EDUCATION" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatItem({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-3xl font-black text-brand-blue md:text-4xl">{number}</p>
      <p className="text-sm font-medium text-text-medium">{label}</p>
    </div>
  )
}

function BenefitItem({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Image src={icon} alt={text} width={48} height={48} className="mb-2 h-12 w-12" />
      <h5 className="text-xs font-semibold uppercase leading-tight text-text-dark">{text}</h5>
    </div>
  )
}
