'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  Menu,
  ChevronDown,
  Phone,
  MessageCircle,
  Camera,
  Film,
  Sparkles,
  Megaphone,
  Briefcase,
  Globe,
  Smartphone,
  ArrowUpRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { services, STUDIO_INFO } from '@/lib/data'
import { cn } from '@/lib/utils'

const serviceIcons: Record<string, typeof Camera> = {
  photography: Camera,
  'videography-events': Film,
  'digital-invitations': Sparkles,
  'advertising-printing': Megaphone,
  'additional-services': Briefcase,
  'website-development': Globe,
  'software-app-development': Smartphone,
}

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export function Header() {
  const pathname = usePathname()
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/95 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          {/* Brand Lockup — Always High Contrast Black on Light */}
          <Link href="/" className="group flex items-center gap-3 shrink-0">
            <div className="relative h-10 w-10 md:h-11 md:w-11 shrink-0 overflow-hidden rounded-md border border-border bg-card shadow-xs">
              <Image
                src="/image/Icon.png"
                alt="Garima Studio emblem"
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl md:text-2xl font-bold tracking-tight leading-none text-foreground">
                Garima Studio
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] mt-1 text-primary font-semibold">
                Est. 2008 &bull; Kudraha
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-7">
            <Link
              href="/"
              className={cn(
                'text-sm font-medium transition-colors',
                pathname === '/'
                  ? 'text-primary font-semibold'
                  : 'text-foreground hover:text-primary'
              )}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesMenuOpen(true)}
              onMouseLeave={() => setServicesMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesMenuOpen}
                onClick={() => setServicesMenuOpen((prev) => !prev)}
                className={cn(
                  'inline-flex items-center gap-1.5 text-sm font-medium transition-colors py-2',
                  pathname?.startsWith('/services')
                    ? 'text-primary font-semibold'
                    : 'text-foreground hover:text-primary'
                )}
              >
                Services
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200',
                    servicesMenuOpen && 'rotate-180'
                  )}
                />
              </button>

              {servicesMenuOpen && (
                <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2 w-[620px]">
                  <div className="rounded-lg border border-border bg-card p-5 shadow-xl">
                    <div className="flex items-center justify-between border-b border-border pb-3 mb-3">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                          7 Integrated Divisions
                        </p>
                        <p lang="hi" className="text-xs text-muted-foreground mt-0.5">
                          {STUDIO_INFO.hindiTagline}
                        </p>
                      </div>
                      <Link
                        href="/services"
                        onClick={() => setServicesMenuOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        View All Services
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {services.map((service) => {
                        const Icon = serviceIcons[service.id] ?? Camera
                        return (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            onClick={() => setServicesMenuOpen(false)}
                            className="group flex items-start gap-3 rounded-md p-2.5 transition-colors hover:bg-secondary"
                          >
                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground leading-tight">
                                {service.title}
                              </p>
                              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                                {service.features.slice(0, 2).join(' · ')}
                              </p>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(1).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'text-primary font-semibold'
                    : 'text-foreground hover:text-primary'
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <a
              href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I would like to enquire about your services.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-secondary"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#1E8E4E]" />
              WhatsApp
            </a>
            <Button asChild size="sm" className="rounded-md font-semibold">
              <Link href="/contact">Start Enquiry</Link>
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:+${STUDIO_INFO.studioPhoneRaw}`}
              aria-label="Call Garima Studio"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-secondary transition-colors"
            >
              <Phone className="h-4 w-4" />
            </a>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-secondary transition-colors"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[88vw] max-w-sm bg-card p-0 flex flex-col text-foreground"
              >
                <SheetHeader className="border-b border-border px-5 py-4 text-left">
                  <SheetTitle className="font-serif text-2xl font-semibold text-foreground">
                    Garima Studio
                  </SheetTitle>
                  <p lang="hi" className="text-xs text-primary font-medium">
                    {STUDIO_INFO.hindiTagline}
                  </p>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground px-2 mb-2">
                      Explore
                    </p>
                    {[
                      { name: 'Home', href: '/' },
                      { name: 'All Services', href: '/services' },
                      { name: 'Portfolio', href: '/portfolio' },
                      { name: 'About Since 2008', href: '/about' },
                      { name: 'Contact & Booking', href: '/contact' },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                          pathname === link.href
                            ? 'bg-primary text-primary-foreground'
                            : 'text-foreground hover:bg-secondary'
                        )}
                      >
                        {link.name}
                        <ArrowUpRight className="h-4 w-4 opacity-70" />
                      </Link>
                    ))}
                  </div>

                  <div className="space-y-1.5 border-t border-border pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground px-2 mb-2">
                      Service Divisions
                    </p>
                    {services.map((service) => {
                      const Icon = serviceIcons[service.id] ?? Camera
                      return (
                        <Link
                          key={service.id}
                          href={`/services/${service.id}`}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-md px-2.5 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                        >
                          <Icon className="h-4 w-4 text-primary shrink-0" />
                          <span className="truncate">{service.title}</span>
                        </Link>
                      )
                    })}
                  </div>
                </div>

                <div className="border-t border-border bg-secondary/70 p-4 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:+${STUDIO_INFO.studioPhoneRaw}`}
                      className="flex flex-col rounded-md border border-border bg-card p-2.5 text-left hover:border-primary transition-colors"
                    >
                      <span className="font-mono text-[10px] uppercase text-muted-foreground">
                        Studio Desk
                      </span>
                      <span className="text-xs font-semibold text-foreground mt-0.5">
                        9838630282
                      </span>
                    </a>
                    <a
                      href={`tel:+${STUDIO_INFO.devPhoneRaw}`}
                      className="flex flex-col rounded-md border border-border bg-card p-2.5 text-left hover:border-primary transition-colors"
                    >
                      <span className="font-mono text-[10px] uppercase text-muted-foreground">
                        Dev &amp; Software
                      </span>
                      <span className="text-xs font-semibold text-foreground mt-0.5">
                        7800017055
                      </span>
                    </a>
                  </div>
                  <Button asChild className="w-full">
                    <a
                      href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I would like to enquire about your services.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  )
}
