import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Globe,
  Layers,
  Database,
  Smartphone,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  StaticWebsiteMockup,
  DynamicAdminMockup,
  SoftwareDashboardMockup,
  AndroidAppMockup,
} from '@/components/device-mockups'
import { STUDIO_INFO, realProjects, DEVELOPER_PROFILE } from '@/lib/data'

const offerings = [
  {
    number: '01',
    icon: Globe,
    title: 'Static Website',
    description:
      'Fast, mobile-first business websites for shops, clinics, restaurants, and local brands with Google Maps & WhatsApp integration.',
    href: '/services/website-development',
    mockup: <StaticWebsiteMockup />,
  },
  {
    number: '02',
    icon: Layers,
    title: 'Dynamic Website',
    description:
      'Admin-panel powered websites so you can publish updates, manage editions or galleries, and track customer enquiries anytime.',
    href: '/services/website-development',
    mockup: <DynamicAdminMockup />,
  },
  {
    number: '03',
    icon: Database,
    title: 'Full Business Website & Software',
    description:
      'Wholesale B2B accounting, GST billing, inventory, and multi-store management systems secured with JWT & role-based access.',
    href: '/services/software-app-development',
    mockup: <SoftwareDashboardMockup />,
  },
  {
    number: '04',
    icon: Smartphone,
    title: 'Mobile App Development',
    description:
      'Custom Android applications built for customer ordering, field teams, and owner dashboards connected to live backends.',
    href: '/services/software-app-development',
    mockup: <AndroidAppMockup />,
  },
]

export function TechShowcase() {
  const featuredLiveProjects = realProjects.filter((p) => p.featuredOnHome)

  return (
    <section className="bg-secondary/60 text-foreground py-16 lg:py-24 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Website, Software &amp; AI Engineering
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Websites, Business Software &amp; Mobile App Development
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Led by{' '}
              <span className="font-semibold text-foreground">
                {DEVELOPER_PROFILE.name} ({DEVELOPER_PROFILE.role})
              </span>
              —building production Next.js websites, FastAPI/Spring Boot/Node backends, billing
              dashboards, and AI-enabled products.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-[#1E8E4E] hover:bg-[#197841] text-white min-h-[44px]"
            >
              <a
                href={`https://wa.me/${STUDIO_INFO.devPhoneRaw}?text=${encodeURIComponent('Namaste, I want to discuss Website / Software / Mobile App development.')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Dev WhatsApp ({STUDIO_INFO.devPhoneDisplay})
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-h-[44px] bg-card">
              <a href={`tel:+${STUDIO_INFO.devPhoneRaw}`}>
                <Phone className="mr-2 h-4 w-4 text-primary" />
                Call Dev Desk
              </a>
            </Button>
          </div>
        </div>

        {/* 4 Core Offerings (Static Clean Grid) */}
        <div className="grid gap-6 md:grid-cols-2">
          {offerings.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between gap-5 shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {item.number} / OFFERING
                  </span>
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.mockup}

              <Link
                href={item.href}
                className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
              >
                View Service Details
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* Real Delivered Production Platforms from Rishi Singh's Portfolio */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-t border-border pt-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                Real Delivered Projects
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mt-1">
                Live Websites &amp; Business Software Built
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={STUDIO_INFO.developerPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Full Developer Portfolio
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary"
              >
                All Projects on Site
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {featuredLiveProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {project.categoryLabel}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900">
                      {project.status}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-foreground">
                    {project.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Visit Live Project
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      Production Delivery
                    </span>
                  )}
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      project.category === 'websites'
                        ? 'Website Development'
                        : 'Software & Mobile App Development'
                    )}`}
                    className="text-xs font-semibold text-foreground hover:text-primary"
                  >
                    Build Similar &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
