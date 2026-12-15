import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check, MessageCircle, Camera, Code2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { services, STUDIO_INFO } from '@/lib/data'

export const metadata: Metadata = {
  title: 'All Services — Photography, Videography, Digital Cards, Websites & Software',
  description:
    'Explore all 7 service divisions at Garima Studio, Kudraha, Basti: Photography & Restoration, Wedding Videography & Reels, Digital Invitations, 3D Ads & Printing, Biodata/Google Maps/Bolero, Website Development, and Software & Android Apps.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services | Garima Studio — From Photography to Websites & Software',
    description:
      '7 integrated creative and digital divisions serving Kudraha, Basti, Uttar Pradesh since 2008.',
    url: '/services',
  },
}

export default function ServicesPage() {
  const studioServices = services.filter((s) => s.contactType === 'studio')
  const devServices = services.filter((s) => s.contactType === 'development')

  return (
    <div className="pt-16 md:pt-20">
      {/* Services Hero — High Contrast Light */}
      <section className="bg-background py-14 lg:py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              7 Integrated Divisions &bull; Est. {STUDIO_INFO.establishedYear}
            </p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              From Photo Restoration to Full-Stack Websites &amp; Software.
            </h1>
            <p lang="hi" className="text-lg font-semibold text-primary">
              {STUDIO_INFO.hindiTagline}
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Reach our Studio Desk ({STUDIO_INFO.studioPhoneDisplay}) for photography, weddings,
              cards, printing, and travel utilities, or our Development Desk (
              {STUDIO_INFO.devPhoneDisplay}) for websites, business software, and Android apps.
            </p>
          </div>

          {/* Quick Jump Anchors */}
          <div className="mt-8 flex flex-wrap gap-2">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:border-primary hover:bg-secondary transition-colors"
              >
                <span className="font-mono text-primary">{service.index}</span>
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Studio & Creative Divisions */}
      <section className="py-14 lg:py-20 bg-secondary/40 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-5">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                <Camera className="h-4 w-4" />
                Creative, Print &amp; Local Services
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground mt-1">
                Studio &amp; Event Divisions (01–05)
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Studio Desk:{' '}
              <a
                href={`tel:+${STUDIO_INFO.studioPhoneRaw}`}
                className="font-bold text-foreground hover:text-primary"
              >
                {STUDIO_INFO.studioPhoneDisplay}
              </a>
            </p>
          </div>

          <div className="space-y-8">
            {studioServices.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 grid gap-0 lg:grid-cols-12 rounded-xl border border-border bg-card overflow-hidden shadow-xs"
              >
                <div className="relative min-h-[240px] lg:col-span-5 overflow-hidden border-b lg:border-b-0 lg:border-r border-border">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div>
                      <span className="font-mono text-xs font-semibold text-primary">
                        DIVISION {service.index}
                      </span>
                      <h3 className="font-serif text-3xl font-bold text-foreground mt-1">
                        {service.title}
                      </h3>
                      <p lang="hi" className="text-sm font-semibold text-primary mt-0.5">
                        {service.hindiTitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {service.subServices.map((sub) => (
                        <div
                          key={sub.name}
                          className="flex items-start gap-2 rounded-md border border-border bg-background px-3 py-2.5"
                        >
                          <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm font-semibold text-foreground">
                            {sub.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                    <Button asChild>
                      <Link href={`/services/${service.id}`}>
                        Explore Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <a
                        href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent(`Namaste Garima Studio, I want to enquire about ${service.title}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="mr-2 h-4 w-4 text-[#1E8E4E]" />
                        WhatsApp Enquiry
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Digital & Software Divisions — High Contrast Light */}
      <section className="py-14 lg:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-border pb-5">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
                <Code2 className="h-4 w-4" />
                Digital &amp; Engineering Divisions
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground mt-1">
                Website, Software &amp; Mobile App Development (06–07)
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Development Desk:{' '}
              <a
                href={`tel:+${STUDIO_INFO.devPhoneRaw}`}
                className="font-bold text-foreground hover:text-primary"
              >
                {STUDIO_INFO.devPhoneDisplay}
              </a>
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {devServices.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between shadow-xs"
              >
                <div className="relative h-56 overflow-hidden border-b border-border">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="font-mono text-xs font-semibold text-primary">
                      DIVISION {service.index}
                    </span>
                    <h3 className="font-serif text-3xl font-bold text-foreground">
                      {service.title}
                    </h3>
                    <p lang="hi" className="text-sm font-semibold text-primary">
                      {service.hindiTitle}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {service.subServices.map((sub) => (
                        <li
                          key={sub.name}
                          className="flex items-start gap-2.5 text-sm font-medium text-foreground"
                        >
                          <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{sub.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                    <Button asChild>
                      <Link href={`/services/${service.id}`}>
                        Explore Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <a
                        href={`https://wa.me/${STUDIO_INFO.devPhoneRaw}?text=${encodeURIComponent(`Namaste Garima Studio, I want to enquire about ${service.title}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="mr-2 h-4 w-4 text-[#1E8E4E]" />
                        Dev WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
