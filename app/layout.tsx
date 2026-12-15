import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/noto-sans-devanagari'
import '@fontsource-variable/jetbrains-mono'
import { Analytics } from '@vercel/analytics/next'
import { SiteShell } from '@/components/site-shell'
import { STUDIO_INFO } from '@/lib/data'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://garimastudio.in'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      'Garima Studio | Photography, Videography, Websites & Software — Kudraha, Basti',
    template: '%s | Garima Studio',
  },
  description:
    'Established in 2008 in Kudraha, Basti, Uttar Pradesh. Garima Studio offers wedding photography & videography, photo restoration, animated digital invitations, banner printing, website development, business software, and Android apps.',
  keywords: [
    'Garima Studio',
    'Garima Studio Kudraha Basti',
    'Wedding Photography Basti',
    'Photo Restoration Basti',
    'Digital Wedding Invitation Basti',
    'Website Development Basti',
    'Business Billing Software Uttar Pradesh',
    'Android App Development Basti',
    'Banner Printing Kudraha',
    'Bolero Booking Kudraha',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Garima Studio',
    title: 'Garima Studio — From Photography to Websites, Software & Digital Innovation',
    description:
      'फ़ोटो से वेबसाइट तक, सब एक जगह। Trusted since 2008 in Kudraha, Basti, UP for wedding photography, digital cards, printing, websites, and business software.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Garima Studio — Creative & Digital Studio Since 2008',
    description:
      'Photography, cinematic videography, digital invitations, websites, business software & Android apps in Kudraha, Basti, UP.',
  },
  icons: {
    icon: [{ url: '/image/logo.png', type: 'image/png' }],
    shortcut: '/image/logo.png',
    apple: '/image/logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#5B1526',
  width: 'device-width',
  initialScale: 1,
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: STUDIO_INFO.name,
  description:
    'Creative photography studio and digital technology partner established in 2008 in Kudraha, Basti, Uttar Pradesh. Services include photography, wedding videography, digital invitations, printing, website development, business software, and Android apps.',
  foundingDate: '2008',
  telephone: [
    STUDIO_INFO.studioPhoneDisplay,
    STUDIO_INFO.devPhoneDisplay,
  ],
  email: STUDIO_INFO.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Garima Studio, Kudraha',
    addressLocality: 'Basti',
    addressRegion: 'Uttar Pradesh',
    postalCode: '272301',
    addressCountry: 'IN',
  },
  areaServed: ['Kudraha', 'Basti', 'Uttar Pradesh'],
  sameAs: [STUDIO_INFO.instagramUrl],
  url: siteUrl,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <SiteShell>{children}</SiteShell>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
