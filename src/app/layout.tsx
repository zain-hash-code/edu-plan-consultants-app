import type { Metadata } from 'next'
import Script from 'next/script'
import '@/styles/globals.css'
import { Providers } from '@/providers/Providers'
import { Preloader } from '@/components/shared/Preloader'

export const metadata: Metadata = {
  title: {
    default: 'Edu Plan Consultants — Overseas Education & MBBS Abroad Experts',
    template: '%s | Edu Plan Consultants',
  },
  description:
    'Edu Plan Consultants helps students achieve admissions and visas for overseas education. Expert guidance for MBBS abroad, Engineering, Management and more.',
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect — eliminates DNS+TLS round-trips before font/CDN requests */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        {/* Google fonts — display=swap prevents invisible text during load */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700,900&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap"
        />
        {/* Theme CSS (served from /public/edu/css — identical to Laravel /edu/css)
            Loads BOTH the welcome.blade.php set (home) AND indexpage.blade.php
            extras (inner pages: assistant.css + assistans-media.css). */}
        <link rel="stylesheet" href="/edu/css/normalizes.css" />
        <link rel="stylesheet" href="/edu/css/styles.css" />
        <link rel="stylesheet" href="/edu/css/medias.css" />
        <link rel="stylesheet" href="/edu/css/assistant.css" />
        <link rel="stylesheet" href="/edu/css/assistans-media.css" />
        <link rel="stylesheet" href="/edu/css/new_styles_css.css" />
        <link rel="stylesheet" href="/edu/css/new_styles_css_media.css" />
        <link rel="stylesheet" href="/edu/css/gallery.css" />
        <link rel="stylesheet" href="/edu/css/bootstrap-grid.min.css" />
        {/* Inline <style> block from indexpage.blade.php — extracted to file.
            Required for .ck-content CMS HTML to render correctly on /page/* routes. */}
        <link rel="stylesheet" href="/edu/css/indexpage-inline.css" />
        {/* CK Editor styles — referenced by indexcountryview.blade.php. Needed
            for .todo-list checkboxes, tables, and other rich-text styling. */}
        <link rel="stylesheet" href="/crmsheet/ckstyle.css" />
        {/* Font Awesome — used by .fa-whatsapp, .fa-plus, .fa-lightbulb-o etc. */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
        />
        {/* Slick carousel CSS — needed for slider markup */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css"
        />
        {/* Owl carousel CSS — used for gallery */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css"
        />
        {/* Mobile/tablet responsiveness fixes + mobile nav drawer — MUST load
            last so it can override the theme. Scoped to mnav-* classes and
            max-width media queries, so desktop layout is untouched. */}
        <link rel="stylesheet" href="/edu/css/responsive-fixes.css" />
      </head>
      <body suppressHydrationWarning>
        {/* Triple-ring page loader — matches the .header_preloader_container
            block from header.blade.php. Fades out 1s after window load. */}
        <Preloader />
        <Providers>{children}</Providers>

        {/* jQuery + theme JS — needed for sticky header + responsive rem scaling.
            menu.js is skipped: it requires .adaptive-menu and .about-section DOM
            nodes that don't exist on this React-rendered home page (it was for the
            Laravel mobile menu drawer). The React Header handles its own menu. */}
        <Script src="https://code.jquery.com/jquery-3.6.0.min.js" strategy="afterInteractive" />
        <Script src="/edu/js/headerSticky.js" strategy="afterInteractive" />
        <Script src="/edu/js/new_style_js.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
