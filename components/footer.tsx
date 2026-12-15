import Link from 'next/link'
import Image from 'next/image'
import {
  Mail,
  MapPin,
  Instagram,
  ArrowUpRight,
  Code2,
  Camera,
  Globe,
} from 'lucide-react'
import { services, STUDIO_INFO } from '@/lib/data'

export function Footer() {
  return (
    <footer className="bg-secondary text-foreground border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Brand Statement */}
        <div className="flex flex-col gap-6 border-b border-border pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Established {STUDIO_INFO.establishedYear} &bull; {STUDIO_INFO.shortLocation}
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              GARIMA STUDIO — From Photography to Websites, Software &amp; Digital Innovation.
            </h2>
            <p lang="hi" className="text-base text-primary font-semibold">
              &ldquo;{STUDIO_INFO.hindiTagline}&rdquo;
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I want to enquire about studio services.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              WhatsApp Studio
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${STUDIO_INFO.devPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I want to discuss a Website / Software / App project.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              WhatsApp Dev Team
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid gap-10 py-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Studio Summary & Social */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border border-border bg-card">
                <Image
                  src="/image/Icon.png"
                  alt="Garima Studio emblem"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground">
                Garima Studio
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Creative photography, wedding cinema, digital invitations, commercial printing,
              websites, billing software, and Android apps under one roof in Kudraha, Basti.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Instagram className="h-3.5 w-3.5 text-primary" />
                {STUDIO_INFO.instagramHandle}
              </a>
              <a
                href={STUDIO_INFO.developerPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Globe className="h-3.5 w-3.5 text-primary" />
                Developer Portfolio
              </a>
            </div>
          </div>

          {/* All 7 Services */}
          <div className="space-y-3.5">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-primary font-semibold">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-foreground/85 transition-colors hover:text-primary hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="space-y-3.5">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-primary font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-foreground/85 transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-foreground/85 transition-colors hover:text-primary">
                  About Us (Since 2008)
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-foreground/85 transition-colors hover:text-primary">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-foreground/85 transition-colors hover:text-primary">
                  Portfolio &amp; Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-foreground/85 transition-colors hover:text-primary">
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Channels */}
          <div className="space-y-3.5">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-primary font-semibold">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Camera className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    Studio Contact
                  </span>
                  <a
                    href={`tel:+${STUDIO_INFO.studioPhoneRaw}`}
                    className="font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {STUDIO_INFO.studioPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Code2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    Development Contact
                  </span>
                  <a
                    href={`tel:+${STUDIO_INFO.devPhoneRaw}`}
                    className="font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {STUDIO_INFO.devPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="text-foreground/85 hover:text-primary transition-colors break-all"
                >
                  {STUDIO_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                <div>
                  <span className="block text-foreground/85">
                    {STUDIO_INFO.fullAddress}
                  </span>
                  <a
                    href={STUDIO_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <span>{STUDIO_INFO.shortLocation}</span>
            <Link href="/admin" className="text-foreground font-medium hover:text-primary transition-colors">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
