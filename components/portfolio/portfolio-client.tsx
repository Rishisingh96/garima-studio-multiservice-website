'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Camera,
  Film,
  Smartphone,
  ArrowRight,
  MessageCircle,
  ExternalLink,
  Code2,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DigitalWeddingInviteMockup } from '@/components/device-mockups'
import {
  portfolioCategories,
  realProjects,
  PortfolioCategory,
  STUDIO_INFO,
  DEVELOPER_PROFILE,
} from '@/lib/data'
import { cn } from '@/lib/utils'

const emptyCategoryDetails: Partial<
  Record<
    PortfolioCategory,
    {
      title: string
      description: string
      serviceHref: string
      phoneRaw: string
      icon: typeof Camera
    }
  >
> = {
  photography: {
    title: 'Studio Photography, Restoration & Albums',
    description:
      'Real client portraits, old photo restorations, colorizations, and printed album layouts are shared privately on WhatsApp or shown in person at our Kudraha studio to respect family privacy.',
    serviceHref: '/services/photography',
    phoneRaw: STUDIO_INFO.studioPhoneRaw,
    icon: Camera,
  },
  wedding: {
    title: 'Haldi to Vidaai Wedding Galleries',
    description:
      'We never display random stock wedding photos as our own work. Message our Studio Desk on WhatsApp to see authentic wedding albums and highlight films from our Basti & regional shoots.',
    serviceHref: '/services/videography-events',
    phoneRaw: STUDIO_INFO.studioPhoneRaw,
    icon: Camera,
  },
  videography: {
    title: 'Cinematic Wedding Films, Drone & Reels',
    description:
      'Request recent Haldi-to-Vidaai cinematic films, drone clips, 3D product advertisement videos, and Instagram/WhatsApp short reels directly on WhatsApp.',
    serviceHref: '/services/videography-events',
    phoneRaw: STUDIO_INFO.studioPhoneRaw,
    icon: Film,
  },
  'mobile-apps': {
    title: 'Custom Android Applications',
    description:
      'We develop custom Android business apps for ordering, field teams, and owner dashboards connected to live Node.js / FastAPI / Spring Boot backends. Contact our Development Desk to discuss your app.',
    serviceHref: '/services/software-app-development',
    phoneRaw: STUDIO_INFO.devPhoneRaw,
    icon: Smartphone,
  },
}

export function PortfolioClient() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all')

  const filteredProjects =
    activeCategory === 'all'
      ? realProjects
      : activeCategory === 'websites' || activeCategory === 'software-projects'
        ? realProjects.filter((p) => p.category === activeCategory)
        : []

  const emptyInfo = emptyCategoryDetails[activeCategory]
  const showDigitalDesigns =
    activeCategory === 'all' || activeCategory === 'digital-designs'

  return (
    <div className="space-y-12">
      {/* Category Filter Strip */}
      <div
        role="tablist"
        aria-label="Filter portfolio by category"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-border pb-3"
      >
        {portfolioCategories.map((cat) => {
          const isSelected = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'shrink-0 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap',
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground hover:border-primary/40 hover:bg-secondary'
              )}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Developer Portfolio Attribution Banner */}
      {(activeCategory === 'all' ||
        activeCategory === 'websites' ||
        activeCategory === 'software-projects') && (
        <div className="rounded-xl border border-border bg-card p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              <Code2 className="h-4 w-4" />
              {DEVELOPER_PROFILE.name} &bull; {DEVELOPER_PROFILE.role}
            </span>
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Real Live Websites, Accounting ERP &amp; AI Projects
            </h2>
            <p className="text-sm text-muted-foreground">
              {DEVELOPER_PROFILE.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button asChild variant="outline">
              <a
                href={STUDIO_INFO.developerPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Full Dev Portfolio
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              className="bg-[#1E8E4E] hover:bg-[#197841] text-white"
            >
              <a
                href={`https://wa.me/${STUDIO_INFO.devPhoneRaw}?text=${encodeURIComponent('Namaste, I saw your portfolio projects and want to discuss a Website / Software project.')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Dev Desk ({STUDIO_INFO.devPhoneDisplay})
              </a>
            </Button>
          </div>
        </div>
      )}

      {/* Media / Mobile Empty State */}
      {emptyInfo && (
        <div className="rounded-xl border border-dashed border-primary/35 bg-card p-8 sm:p-12 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <emptyInfo.icon className="h-7 w-7" />
          </div>
          <div className="max-w-2xl mx-auto space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Verified Work Guarantee
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              {emptyInfo.title}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {emptyInfo.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Button
              asChild
              size="lg"
              className="bg-[#1E8E4E] hover:bg-[#197841] text-white"
            >
              <a
                href={`https://wa.me/${emptyInfo.phoneRaw}?text=${encodeURIComponent(`Namaste Garima Studio, please share real ${activeCategory} samples.`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Request Samples on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={emptyInfo.serviceHref}>
                Explore Service Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Real Websites & Software Projects Grid */}
      {filteredProjects.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between gap-5 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {project.categoryLabel}
                  </span>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                      project.status === 'Live'
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-secondary text-foreground'
                    )}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <div className="flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Website
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
                <Link
                  href={`/services/${project.relatedServiceId}`}
                  className="text-xs font-semibold text-foreground hover:text-primary"
                >
                  Service &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Digital Designs Showcase */}
      {showDigitalDesigns && (
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <DigitalWeddingInviteMockup />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Digital Designs &amp; Invitations
            </span>
            <h3 className="font-serif text-3xl font-bold text-foreground">
              Animated Digital Wedding Cards &amp; Birthday Invites
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Interactive wedding invitations with live countdowns, one-tap Google Maps venue
              pins, calendar reminders, and WhatsApp-friendly animated formats—plus personalized
              birthday greeting cards and kids party invites.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild>
                <Link href="/services/digital-invitations">
                  Explore Digital Invitations
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a
                  href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, please share Digital Wedding / Birthday Card samples.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4 text-[#1E8E4E]" />
                  Request Card Samples
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
