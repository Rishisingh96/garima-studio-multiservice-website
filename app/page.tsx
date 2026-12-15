import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  Instagram,
  Camera,
  Code2,
  Layers,
  Sparkles,
  HeartHandshake,
  Building2,
  Mail,
  ArrowUpRight,
  Check,
  Globe,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TechShowcase } from '@/components/home/tech-showcase'
import { EnquiryForm } from '@/components/contact/enquiry-form'
import { services, STUDIO_INFO } from '@/lib/data'

const whyChooseItems = [
  {
    index: '01',
    icon: Sparkles,
    title: 'Experience Since 2008',
    description:
      'Serving families, weddings, and local businesses in Kudraha and Basti since 2008 with reliable personal accountability.',
  },
  {
    index: '02',
    icon: Layers,
    title: 'Multiple Services Under One Roof',
    description:
      'Photography, restoration, wedding cinema, digital cards, printing, Bolero booking, websites, software, and Android apps in one place.',
  },
  {
    index: '03',
    icon: Camera,
    title: 'Photography & Digital Expertise',
    description:
      'Rare combination of visual storytelling and full-stack software engineering—helping your brand shine both in print and online.',
  },
  {
    index: '04',
    icon: HeartHandshake,
    title: 'Personalized Solutions',
    description:
      'Every wedding film, digital card, business website, or billing system is customized around your exact requirements.',
  },
  {
    index: '05',
    icon: Building2,
    title: 'Local Business Support',
    description:
      'Walk into our Kudraha studio or call directly. Dependable local help for Google Maps listings, advertising, and software support.',
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col pt-16 md:pt-20">
      {/* 1. CLEAN LIGHT HIGH-CONTRAST HERO SECTION */}
      <section className="bg-background text-foreground py-12 sm:py-16 lg:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-secondary px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary font-semibold">
                  Est. {STUDIO_INFO.establishedYear} &bull; {STUDIO_INFO.shortLocation}
                </span>
              </div>

              <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl leading-[1.08]">
                {STUDIO_INFO.heroHeadline}
              </h1>

              <div className="space-y-1.5 border-l-4 border-primary pl-4">
                <p
                  lang="hi"
                  className="text-lg sm:text-xl md:text-2xl font-semibold text-primary leading-snug"
                >
                  {STUDIO_INFO.heroHindiSubheadline}
                </p>
                <p lang="hi" className="text-sm font-medium text-muted-foreground">
                  &ldquo;{STUDIO_INFO.hindiTagline}&rdquo;
                </p>
              </div>

              <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                Wedding photography &amp; cinematic films, photo restoration, animated digital
                invitations, 3D product ads &amp; banner printing—alongside modern business websites,
                billing/inventory software, and Android apps.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <Button asChild size="lg" className="min-h-[48px] px-7 text-sm font-semibold">
                  <Link href="/services">
                    Explore Services
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="min-h-[48px] px-7 text-sm font-semibold bg-[#1E8E4E] hover:bg-[#197841] text-white"
                >
                  <a
                    href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I visited your website and would like to enquire.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Contact on WhatsApp
                  </a>
                </Button>
              </div>

              {/* Dual Desk Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl">
                <a
                  href={`tel:+${STUDIO_INFO.studioPhoneRaw}`}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 hover:border-primary transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Camera className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Studio Contact
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      {STUDIO_INFO.studioPhoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:+${STUDIO_INFO.devPhoneRaw}`}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 hover:border-primary transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Code2 className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Development Contact
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      {STUDIO_INFO.devPhoneDisplay}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Clean Visual Card (No floating white text over photo) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/image/Weeding.jpg"
                    alt="Garima Studio Indian wedding photography and cinematic coverage"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4 bg-card border-t border-border">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                      7 Divisions &bull; Since 2008
                    </p>
                    <p className="text-sm font-bold text-foreground mt-0.5">
                      Photography, Cards, Printing, Websites &amp; Apps
                    </p>
                  </div>
                  <Link
                    href="/portfolio"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    aria-label="View Portfolio"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATIC 7-CATEGORY SERVICES GRID (Easy to Scan, Zero Hidden Tabs) */}
      <section className="py-16 lg:py-24 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                All 7 Service Divisions
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Everything Creative &amp; Digital Under One Roof
              </h2>
            </div>
            <Button asChild variant="outline" className="w-fit bg-card">
              <Link href="/services">
                View Complete Service Directory
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const whatsappNumber =
                service.contactType === 'development'
                  ? STUDIO_INFO.devPhoneRaw
                  : STUDIO_INFO.studioPhoneRaw

              return (
                <article
                  key={service.id}
                  className="rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-primary">
                          Division {service.index}
                        </span>
                        <span className="rounded bg-secondary px-2 py-0.5 text-[11px] font-semibold text-foreground">
                          {service.contactType === 'development'
                            ? 'Dev Desk'
                            : 'Studio Desk'}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-bold text-foreground">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.shortDescription}
                      </p>

                      <ul className="space-y-1.5 pt-2">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs font-medium text-foreground"
                          >
                            <Check className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 pt-0 flex flex-wrap gap-2.5">
                    <Button asChild size="sm" className="flex-1 min-h-[40px]">
                      <Link href={`/services/${service.id}`}>
                        Explore Details
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="min-h-[40px]"
                    >
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Namaste Garima Studio, I want to enquire about ${service.title}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="mr-1.5 h-3.5 w-3.5 text-[#1E8E4E]" />
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. WEBSITE, SOFTWARE & APP SHOWCASE (With Real Projects from rishi-singh-portfolio.vercel.app) */}
      <TechShowcase />

      {/* 4. BRAND STORY (Since 2008) & WHY CHOOSE US */}
      <section className="py-16 lg:py-24 bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Brand Story */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                Our Journey &bull; Est. {STUDIO_INFO.establishedYear}
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Serving Kudraha &amp; Basti Since 2008
              </h2>
              <p lang="hi" className="text-base font-semibold text-primary">
                &ldquo;{STUDIO_INFO.hindiTagline}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Garima Studio began in 2008 in Kudraha, Basti as a trusted local photography and
                print studio. Over the years, we expanded into animated digital invitations, 3D
                product ads, websites, business management software, and Android apps—so local
                families and businesses never have to look elsewhere.
              </p>
              <Button asChild variant="outline">
                <Link href="/about">
                  Read Full Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {whyChooseItems.map((item) => (
                <div
                  key={item.index}
                  className="rounded-lg border border-border bg-card p-5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <item.icon className="h-5 w-5 text-primary" />
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT & LOCATION SECTION */}
      <section className="py-16 lg:py-24 bg-secondary/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Contact Desks & Location */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                  Reach Us Directly
                </p>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Book a Shoot or Discuss a Digital Project
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Direct numbers for fast response—contact our Studio Desk or Development Desk.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-lg border border-border bg-card p-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase text-primary">
                      Studio Contact
                    </span>
                    <Camera className="h-4 w-4 text-primary" />
                  </div>
                  <p className="font-serif text-2xl font-bold text-foreground">
                    {STUDIO_INFO.studioPhoneDisplay}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Photography, Weddings, Digital Cards, Printing, Biodata &amp; Bolero
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button asChild size="sm" variant="outline">
                      <a href={`tel:+${STUDIO_INFO.studioPhoneRaw}`}>
                        <Phone className="mr-1.5 h-3.5 w-3.5" />
                        Call Studio
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      className="bg-[#1E8E4E] hover:bg-[#197841] text-white"
                    >
                      <a
                        href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I want to enquire about studio services.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="mr-1.5 h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase text-primary">
                      Development Contact
                    </span>
                    <Code2 className="h-4 w-4 text-primary" />
                  </div>
                  <p className="font-serif text-2xl font-bold text-foreground">
                    {STUDIO_INFO.devPhoneDisplay}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Websites, Admin Panels, Billing &amp; Multi-Store Software, Android Apps
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button asChild size="sm" variant="outline">
                      <a href={`tel:+${STUDIO_INFO.devPhoneRaw}`}>
                        <Phone className="mr-1.5 h-3.5 w-3.5" />
                        Call Dev Desk
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      className="bg-[#1E8E4E] hover:bg-[#197841] text-white"
                    >
                      <a
                        href={`https://wa.me/${STUDIO_INFO.devPhoneRaw}?text=${encodeURIComponent('Namaste, I want to discuss Website / Software / App development.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="mr-1.5 h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-sm text-foreground">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">{STUDIO_INFO.fullAddress}</p>
                    <a
                      href={STUDIO_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline mt-0.5"
                    >
                      Open on Google Maps
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-primary">
                    {STUDIO_INFO.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 text-primary shrink-0" />
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    Instagram {STUDIO_INFO.instagramHandle}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-primary shrink-0" />
                  <a
                    href={STUDIO_INFO.developerPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    Developer Portfolio (rishi-singh-portfolio.vercel.app)
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form + Map */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-xs">
                <div className="mb-5">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                    Send an Enquiry
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Submit your details below or send them directly via WhatsApp.
                  </p>
                </div>
                <EnquiryForm compact />
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <iframe
                  title="Garima Studio Location Map — Kudraha, Basti, Uttar Pradesh"
                  src={STUDIO_INFO.googleMapsEmbedUrl}
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
