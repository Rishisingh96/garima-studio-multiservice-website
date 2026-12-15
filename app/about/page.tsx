import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  MessageCircle,
  MapPin,
  Camera,
  Code2,
  HeartHandshake,
  Layers,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { STUDIO_INFO, DEVELOPER_PROFILE, services } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About Garima Studio (Since 2008) — Kudraha, Basti',
  description:
    'Learn about Garima Studio, established in 2008 in Kudraha, Basti, Uttar Pradesh. From photography and wedding cinema to digital invitations, printing, websites, and business software.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Garima Studio — Creative & Digital Partner Since 2008',
    description:
      'फ़ोटो से वेबसाइट तक, सब एक जगह। Serving Kudraha, Basti, and surrounding areas since 2008.',
    url: '/about',
  },
}

const pillars = [
  {
    icon: Camera,
    title: 'Craftsmanship in Visuals',
    description:
      'Every portrait, restoration, wedding film, and banner is handled with patience—preserving natural skin tones, emotional moments, and sharp print quality.',
  },
  {
    icon: Code2,
    title: 'Full-Stack & AI Engineering',
    description:
      'Led by Rishi Singh, we build fast websites, admin panels, B2B billing/inventory software, and Android apps using modern TypeScript, Next.js, FastAPI, and Spring Boot.',
  },
  {
    icon: Layers,
    title: 'Everything Under One Roof',
    description:
      'Instead of coordinating separate photographers, designers, printers, and software developers, families and businesses get one accountable local studio.',
  },
  {
    icon: HeartHandshake,
    title: 'Honest Local Relationships',
    description:
      'Rooted in Kudraha, Basti since 2008, we value transparent conversations, direct phone/WhatsApp access, and dependable long-term support.',
  },
]

export default function AboutPage() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Editorial Hero */}
      <section className="bg-background py-14 lg:py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                Established {STUDIO_INFO.establishedYear} &bull; {STUDIO_INFO.shortLocation}
              </p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.08]">
                A Trusted Local Studio Evolving From Film &amp; Print to Full-Stack Digital Craft.
              </h1>
              <p lang="hi" className="text-xl font-semibold text-primary">
                &ldquo;{STUDIO_INFO.hindiTagline}&rdquo;
              </p>
              <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
                Founded in 2008 in Kudraha, Basti, Garima Studio began with a simple purpose:
                helping families preserve life&apos;s memories with honesty and care. Today, we unite
                traditional studio photography, wedding cinema, digital invitations, and printing
                with modern website, business software, and Android app development.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg">
                  <Link href="/services">
                    Explore All 7 Divisions
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact">Visit or Contact Us</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-md">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/image/DSLR Camera.jpg"
                    alt="Professional DSLR camera rig at Garima Studio"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 border-t border-border bg-card">
                  <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                    Since 2008
                  </p>
                  <p className="font-serif text-xl font-bold text-foreground mt-0.5">
                    {STUDIO_INFO.fullAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 bg-secondary/40 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              How We Work
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Our Guiding Principles
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-lg border border-border bg-card p-6 sm:p-7 space-y-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Lead & Stack */}
      <section className="py-16 bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                Software &amp; Web Engineering Desk
              </p>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                {DEVELOPER_PROFILE.name} — {DEVELOPER_PROFILE.role}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {DEVELOPER_PROFILE.summary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="outline">
                  <a
                    href={STUDIO_INFO.developerPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Developer Portfolio
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a
                    href={STUDIO_INFO.developerGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Profile
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
              {DEVELOPER_PROFILE.coreStacks.map((stack) => (
                <div
                  key={stack}
                  className="rounded-md border border-border bg-secondary/50 px-3.5 py-2.5 text-xs font-semibold text-foreground"
                >
                  {stack}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7 Divisions Summary */}
      <section className="py-16 bg-secondary/35 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                Complete Capabilities
              </p>
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl mt-1">
                7 Specialized Service Verticals
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-primary hover:underline inline-flex items-center"
            >
              View Full Service Catalog
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {service.index}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Studio Banner */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-mono font-semibold text-primary">
            <MapPin className="h-3.5 w-3.5" />
            {STUDIO_INFO.fullAddress}
          </div>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Let&apos;s Work Together on Your Next Celebration or Digital Project
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="bg-[#1E8E4E] hover:bg-[#197841] text-white"
            >
              <a
                href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I would like to connect with you.')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Studio ({STUDIO_INFO.studioPhoneDisplay})
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href={`https://wa.me/${STUDIO_INFO.devPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I want to discuss Website / Software development.')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Dev Desk ({STUDIO_INFO.devPhoneDisplay})
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
