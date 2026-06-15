/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react'
import { Header } from '@/components/shared/Header'
import { Footer } from '@/components/shared/Footer'
import { AdmissionDialog } from '@/components/shared/AdmissionDialog'
import { WhatsAppChat } from '@/components/shared/WhatsAppChat'
import { HeroPage } from '@/features/pages/components/HeroPage'

/**
 * Reusable wrapper for any /page-like inner route.
 * Reproduces the `indexpage.blade.php` layout: header → heropage → content → footer.
 */
interface InnerPageShellProps {
  title: string
  pageBg: string
  children: ReactNode
}

export function InnerPageShell({ title, pageBg, children }: InnerPageShellProps) {
  return (
    <>
      <Header />
      <HeroPage title={title} pageBg={pageBg} />

      <section className="about-section single_page only_page">
        <div className="rectangle-decorate-block">
          <img className="rectangle-decorate-block__arr-transparent" src="/vendor/themes/edu/img/icons/arr-decorateTranspatent.svg" alt="Edu Plan Consultants" loading="lazy" />
          <img className="rectangle-decorate-block__arr-white" src="/vendor/themes/edu/img/icons/arr-decorateWhiteOpacity.svg" alt="Edu Plan Consultants" loading="lazy" />
          <div className="rectangle-decorate-block__red" />
          <div className="rectangle-decorate-block__transparent" />
        </div>
        <div className="square-decorate" />
        <div className="square-decorate square-decorate--transparent" />
        <img src="/vendor/themes/edu/img/icons/arr-decorate-grey.svg" alt="Edu Plan Consultants" loading="lazy" className="arrow-decorate" />
        <div className="diamond-decorate diamond-decorate--blue">
          <div className="diamond-decorate-transparent" />
        </div>

        {children}
      </section>

      <Footer />
      <AdmissionDialog />
      <WhatsAppChat />
    </>
  )
}
