import Image from 'next/image'
import Link from 'next/link'
import type { SiteGeneralSettings } from '@/features/home/types'

interface SocialNavProps {
  settings: Pick<
    SiteGeneralSettings,
    'email1' | 'instagramUrl' | 'linkedinUrl' | 'youtubeUrl'
  >
}

/**
 * Floating social icons sidebar — matches .social-nav-wrap on the Laravel site.
 * Fixed to the left side of the screen on desktop.
 */
export function SocialNav({ settings }: SocialNavProps) {
  return (
    <div className="social-nav-wrap fixed left-0 top-1/3 z-[90] hidden lg:block">
      <nav>
        <ul
          className="flex flex-col items-center gap-[0.875rem] rounded-[1.0625rem] bg-white px-[0.4375rem] pb-[1.125rem] pt-[2.5rem] shadow-md"
          style={{ position: 'relative' }}
        >
          {/* WhatsApp icon on top */}
          <li className="absolute -top-[1.25rem] left-[-0.3125rem]">
            <div className="flex h-[2.9375rem] w-[2.9375rem] items-center justify-center rounded-full bg-white shadow">
              <Image
                src="/icons/whatsapp 1.svg"
                alt="WhatsApp"
                width={31}
                height={31}
              />
            </div>
          </li>

          <li className="mt-4">
            <Link href={`mailto:${settings.email1}`} rel="nofollow" className="block">
              <Image src="/icons/envelope.svg" alt="Email" width={21} height={21} />
            </Link>
          </li>
          <li>
            <Link href="https://wa.me/+917006779532" rel="nofollow" target="_blank" className="block">
              <Image src="/icons/whatsUp.svg" alt="WhatsApp" width={21} height={21} />
            </Link>
          </li>
          <li>
            <Link href="tel:+917006779532" rel="nofollow" className="block">
              <Image src="/icons/vider.svg" alt="Phone" width={21} height={21} />
            </Link>
          </li>
          <li>
            <Link href="https://t.me/eduplanconsultants" rel="nofollow" target="_blank" className="block">
              <Image src="/icons/telegram.svg" alt="Telegram" width={21} height={21} />
            </Link>
          </li>
          <li>
            <Link href={settings.instagramUrl} rel="nofollow" target="_blank" className="block">
              <Image src="/icons/instagram.svg" alt="Instagram" width={21} height={21} />
            </Link>
          </li>
          <li>
            <Link href={settings.linkedinUrl} rel="nofollow" target="_blank" className="block">
              <Image src="/icons/linked-in.svg" alt="LinkedIn" width={21} height={21} />
            </Link>
          </li>
          <li>
            <Link href={settings.youtubeUrl} rel="nofollow" target="_blank" className="block">
              <Image src="/icons/youtube.svg" alt="YouTube" width={21} height={21} />
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}
