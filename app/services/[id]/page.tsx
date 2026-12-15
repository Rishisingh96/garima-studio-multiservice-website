import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {
  Check,
  Phone,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
  Sparkles,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  services,
  realProjects,
  LEGACY_SERVICE_REDIRECTS,
  STUDIO_INFO,
  type Service,
} from '@/lib/data'
import {
  DigitalWeddingInviteMockup,
  StaticWebsiteMockup,
  DynamicAdminMockup,
  SoftwareDashboardMockup,
  AndroidAppMockup,
} from '@/components/device-mockups'
import { cn } from '@/lib/utils'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return services.map((service) => ({
    id: service.id,
  }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params
  const resolvedId = LEGACY_SERVICE_REDIRECTS[id] ?? id
  const service = services.find((s) => s.id === resolvedId)

  if (!service) {
    return {
      title: 'Service Not Found',
    }
  }

  return {
    title: `${service.title} in Kudraha, Basti`,
    description: service.shortDescription,
    alternates: {
      canonical: `/services/${service.id}`,
    },
    openGraph: {
      title: `${service.title} | Garima Studio`,
      description: service.shortDescription,
      url: `/services/${service.id}`,
    },
  }
}

function ServiceVisualShowcase({ service }: { service: Service }) {
  if (service.id === 'digital-invitations') {
    return (
      <div className="rounded-xl border border-border bg-secondary/40 p-6 sm:p-8 flex flex-col items-center justify-center">
        <DigitalWeddingInviteMockup />
        <p className="mt-4 text-xs font-mono text-muted-foreground text-center">
          Interactive Wedding &amp; Birthday Invitation Preview
        </p>
      </div>
    )
  }

  if (service.id === 'website-development') {
    const webProjects = realProjects.filter((p) => p.category === 'websites')
    return (
      <div className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              Static Business Website
            </p>
            <StaticWebsiteMockup />
          </div>
          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              Dynamic Website + Admin Control
            </p>
            <DynamicAdminMockup />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-bold text-foreground">
            Real Websites Delivered
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {webProjects.slice(0, 4).map((proj) => (
              <div
                key={proj.id}
                className="rounded-lg border border-border bg-card p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-primary">
                      {proj.categoryLabel}
                    </span>
                    <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-semibold text-foreground">
                      {proj.status}
                    </span>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-foreground mt-1">
                    {proj.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    {proj.shortDescription}
                  </p>
                </div>
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Visit Live Website
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (service.id === 'software-app-development') {
    const swProjects = realProjects.filter(
      (p) => p.category === 'software-projects'
    )
    return (
      <div className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              Multi-Store, Inventory &amp; Billing Suite
            </p>
            <SoftwareDashboardMockup />
          </div>
          <div className="lg:col-span-5 space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold text-center">
              Custom Android Application
            </p>
            <AndroidAppMockup />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-bold text-foreground">
            Real Business Software Delivered
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {swProjects.slice(0, 4).map((proj) => (
              <div
                key={proj.id}
                className="rounded-lg border border-border bg-card p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-primary">
                      {proj.categoryLabel}
                    </span>
                    <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-semibold text-foreground">
                      {proj.status}
                    </span>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-foreground mt-1">
                    {proj.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    {proj.shortDescription}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Visit Live Platform
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      GitHub Repository
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const galleryImages =
    service.id === 'photography'
      ? [
          {
            src: '/image/DSLR Camera.jpg',
            alt: 'Professional DSLR cinema rig and studio lighting',
          },
          {
            src: '/image/Album.jpg',
            alt: 'Custom printed wedding photo album',
          },
        ]
      : service.id === 'videography-events'
        ? [
            {
              src: '/image/Weeding.jpg',
              alt: 'Indian wedding ceremony photography and videography',
            },
            {
              src: '/image/Drone.jpg',
              alt: 'Aerial drone coverage of illuminated event venue',
            },
          ]
        : [{ src: service.image, alt: service.imageAlt }]

  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-center rounded-xl border border-border bg-card p-6 sm:p-8">
      <div
        className={cn(
          'md:col-span-5 grid gap-3',
          galleryImages.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
        )}
      >
        {galleryImages.map((img) => (
          <div
            key={img.src}
            className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 50vw, 22vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="md:col-span-7 space-y-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-primary font-semibold">
          <Sparkles className="h-3.5 w-3.5" />
          Authentic Studio Work Samples
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
          Request Real {service.title} Samples Directly
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          To respect client privacy and avoid generic stock galleries, we share real albums,
          restoration before/afters, event reels, and printed samples directly on WhatsApp or in
          person at our Kudraha studio.
        </p>
        <div className="pt-1 flex flex-wrap gap-3">
          <Button
            asChild
            size="sm"
            className="bg-[#1E8E4E] hover:bg-[#197841] text-white"
          >
            <a
              href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent(`Namaste Garima Studio, please share real ${service.title} sample work.`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Request Samples on WhatsApp
            </a>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link href="/portfolio">Open Portfolio Hub</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id } = await params

  if (LEGACY_SERVICE_REDIRECTS[id]) {
    redirect(`/services/${LEGACY_SERVICE_REDIRECTS[id]}`)
  }

  const service = services.find((s) => s.id === id)
  if (!service) {
    notFound()
  }

  const contactPhoneDisplay =
    service.contactType === 'development'
      ? STUDIO_INFO.devPhoneDisplay
      : STUDIO_INFO.studioPhoneDisplay
  const contactPhoneRaw =
    service.contactType === 'development'
      ? STUDIO_INFO.devPhoneRaw
      : STUDIO_INFO.studioPhoneRaw
  const deskLabel =
    service.contactType === 'development'
      ? 'Development Desk'
      : 'Studio Desk'

  const relatedServices = services.filter((s) =>
    service.relatedIds.includes(s.id)
  )

  return (
    <div className="pt-16 md:pt-20">
      {/* 1. HIGH-CONTRAST LIGHT HERO */}
      <section className="bg-background text-foreground border-b border-border py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-primary font-semibold hover:underline mb-6"
          >
            <ArrowLeft className="mr-2 h-3.5 w-3.5" />
            All 7 Service Divisions
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-primary/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-primary font-semibold">
                  Division {service.index}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  {deskLabel}: {contactPhoneDisplay}
                </span>
              </div>

              <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.08]">
                {service.title}
              </h1>

              <p lang="hi" className="text-lg font-semibold text-primary">
                {service.hindiTitle}
              </p>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="min-h-[46px] bg-[#1E8E4E] hover:bg-[#197841] text-white"
                >
                  <a
                    href={`https://wa.me/${contactPhoneRaw}?text=${encodeURIComponent(`Namaste Garima Studio, I want to enquire about ${service.title}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp {deskLabel}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="min-h-[46px] bg-card">
                  <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                    Book / Request Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              {service.id === 'digital-invitations' ? (
                <DigitalWeddingInviteMockup />
              ) : service.id === 'website-development' ? (
                <StaticWebsiteMockup />
              ) : service.id === 'software-app-development' ? (
                <SoftwareDashboardMockup />
              ) : (
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-md">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. DETAILED SERVICE INFORMATION */}
      <section className="py-14 lg:py-20 bg-secondary/35 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Detailed Offerings
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
              What Is Included in {service.title}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.subServices.map((item, idx) => (
              <div
                key={item.name}
                className="rounded-lg border border-border bg-card p-6 space-y-2"
              >
                <span className="font-mono text-xs font-semibold text-primary">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {item.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RELEVANT GALLERY / LIVE WORK SHOWCASE */}
      <section className="py-14 lg:py-20 bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Preview &amp; Samples
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Experience &amp; Visual Reference
            </h2>
          </div>

          <ServiceVisualShowcase service={service} />
        </div>
      </section>

      {/* 4. WORKFLOW */}
      <section className="py-14 lg:py-20 bg-secondary/35 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Step-by-Step Process
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
              How We Deliver {service.title}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {service.workflow.map((wf) => (
              <div
                key={wf.step}
                className="rounded-lg border border-border bg-card p-6 space-y-2.5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-xs font-mono font-semibold text-primary-foreground">
                  {wf.step}
                </span>
                <h3 className="font-serif text-xl font-bold text-foreground">
                  {wf.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {wf.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PACKAGES / SCOPE OPTIONS */}
      <section className="py-14 lg:py-20 bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Tailored Tiers
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Choose Your Scope or Custom Package
            </h2>
            <p className="text-sm text-muted-foreground">
              Every project is quoted transparently based on your exact requirements.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {service.packages.map((pkg) => (
              <div
                key={pkg.name}
                className={cn(
                  'relative rounded-xl border bg-card p-6 sm:p-7 flex flex-col justify-between space-y-6',
                  pkg.popular
                    ? 'border-primary ring-1 ring-primary shadow-md'
                    : 'border-border'
                )}
              >
                <div>
                  {pkg.popular && (
                    <span className="inline-block rounded bg-primary px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary-foreground mb-3">
                      Popular Option
                    </span>
                  )}
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-primary">
                    {pkg.price}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  variant={pkg.popular ? 'default' : 'outline'}
                  className="w-full min-h-[44px]"
                >
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}&package=${encodeURIComponent(pkg.name)}`}
                  >
                    Enquire About {pkg.name}
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-14 lg:py-20 bg-secondary/35 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                Common Questions
              </p>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-lg border border-border bg-card p-6 space-y-2"
                >
                  <h3 className="flex items-start gap-2.5 text-base font-bold text-foreground">
                    <HelpCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-7">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. RELATED SERVICES */}
      <section className="py-14 bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-serif text-3xl font-bold text-foreground">
            Related Services
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                href={`/services/${rel.id}`}
                className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <span className="font-mono text-xs font-semibold text-primary">
                  Division {rel.index}
                </span>
                <h3 className="font-serif text-2xl font-bold text-foreground mt-1">
                  {rel.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {rel.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center text-xs font-semibold text-primary group-hover:underline">
                  Explore Service
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL ENQUIRY CTA */}
      <section className="py-16 bg-secondary/60">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            Direct {deskLabel} &bull; {STUDIO_INFO.shortLocation}
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Ready to Discuss Your {service.title} Requirements?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Speak directly with our team at{' '}
            <span className="font-bold text-foreground">{contactPhoneDisplay}</span> or send your
            enquiry online.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="min-h-[46px] bg-[#1E8E4E] hover:bg-[#197841] text-white"
            >
              <a
                href={`https://wa.me/${contactPhoneRaw}?text=${encodeURIComponent(`Namaste Garima Studio, I want to enquire about ${service.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Now
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-[46px] bg-card">
              <a href={`tel:+${contactPhoneRaw}`}>
                <Phone className="mr-2 h-4 w-4 text-primary" />
                Call {contactPhoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
