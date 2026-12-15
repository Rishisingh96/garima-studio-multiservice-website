import type { Metadata } from 'next'
import { PortfolioClient } from '@/components/portfolio/portfolio-client'
import { STUDIO_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Portfolio & Capability Showcases — Photography, Digital Designs, Websites & Apps',
  description:
    'Explore Garima Studio capability previews across Digital Invitations, Static & Dynamic Websites, Multi-Store Billing Software, and Android Apps, or request real Photography & Wedding samples.',
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: 'Portfolio & Showcases | Garima Studio',
    description:
      'Explore digital invitations, websites, business software, and studio sample requests from Garima Studio, Kudraha, Basti.',
    url: '/portfolio',
  },
}

export default function PortfolioPage() {
  return (
    <div className="pt-16 md:pt-20">
      <section className="bg-background py-16 lg:py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Portfolio &amp; Interactive Previews &bull; {STUDIO_INFO.shortLocation}
            </p>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Crafted Visuals &amp; Live Digital Architecture
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Browse interactive capability showcases for Digital Designs, Websites, Software
              Projects, and Mobile Apps, or request authentic client wedding and photography
              samples directly via WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-secondary/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioClient />
        </div>
      </section>
    </div>
  )
}
