import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ContactClient } from '@/components/contact/contact-client'
import { STUDIO_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact & Booking — Kudraha, Basti, Uttar Pradesh',
  description:
    'Contact Garima Studio in Kudraha, Basti, UP. Call or WhatsApp Studio Desk (+91 9838630282) for photography, weddings, and digital cards, or Development Desk (+91 7800017055) for websites, software, and Android apps.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Garima Studio | Kudraha, Basti',
    description:
      'Studio Contact: 9838630282 | Development Contact: 7800017055 | Kudraha, Basti, Uttar Pradesh.',
    url: '/contact',
  },
}

export default function ContactPage() {
  return (
    <div className="pt-16 md:pt-20">
      <section className="bg-background py-16 lg:py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Contact &amp; Consultation &bull; {STUDIO_INFO.shortLocation}
            </p>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Connect With Garima Studio
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Whether you are planning a wedding shoot, ordering animated digital invitations,
              booking a Bolero, or building custom business software and websites—reach the exact
              team you need below.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-secondary/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                Loading enquiry form...
              </div>
            }
          >
            <ContactClient />
          </Suspense>
        </div>
      </section>
    </div>
  )
}
