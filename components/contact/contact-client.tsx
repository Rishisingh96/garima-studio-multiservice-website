'use client'

import { useSearchParams } from 'next/navigation'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  Camera,
  Code2,
  ArrowUpRight,
  Clock,
  Globe,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EnquiryForm } from '@/components/contact/enquiry-form'
import { STUDIO_INFO } from '@/lib/data'

export function ContactClient() {
  const searchParams = useSearchParams()
  const preselectedService = searchParams.get('service') ?? ''
  const preselectedPackage = searchParams.get('package') ?? ''

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Left: Enquiry Form */}
      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-xs">
          <div className="mb-6 space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
              Online Booking &amp; Quote
            </span>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Send Us Your Requirement
            </h2>
            <p className="text-sm text-muted-foreground">
              Fill in your details below and choose whether to submit directly or send instantly
              over WhatsApp.
            </p>
          </div>
          <EnquiryForm
            key={`${preselectedService}-${preselectedPackage}`}
            defaultService={preselectedService}
            defaultPackage={preselectedPackage}
          />
        </div>

        {/* Google Map Embed */}
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span>{STUDIO_INFO.fullAddress}</span>
            </div>
            <a
              href={STUDIO_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Directions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <iframe
            title="Garima Studio Kudraha Basti Google Map"
            src={STUDIO_INFO.googleMapsEmbedUrl}
            className="h-64 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Right: Dedicated Studio & Development Contact Desks (High Contrast Light) */}
      <div className="lg:col-span-5 space-y-6">
        {/* Studio Contact Card */}
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
              Studio Contact
            </span>
            <Camera className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-serif text-3xl font-bold text-foreground">
              {STUDIO_INFO.studioPhoneDisplay}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              For Photography, Photo Restoration, Wedding Videography, Reels, Digital Invitations,
              Banner Printing, Biodata, Google Maps &amp; Bolero Booking.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <Button asChild variant="outline" className="min-h-[44px]">
              <a href={`tel:+${STUDIO_INFO.studioPhoneRaw}`}>
                <Phone className="mr-2 h-4 w-4 text-primary" />
                Call Studio
              </a>
            </Button>
            <Button
              asChild
              className="min-h-[44px] bg-[#1E8E4E] hover:bg-[#197841] text-white"
            >
              <a
                href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I want to enquire about studio services.')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>

        {/* Development Contact Card */}
        <div className="rounded-xl border-2 border-primary/25 bg-secondary/60 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
              Development Contact
            </span>
            <Code2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-serif text-3xl font-bold text-foreground">
              {STUDIO_INFO.devPhoneDisplay}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              For Static &amp; Dynamic Websites, Admin Panels, Business Management Software,
              Multi-Store Billing/Inventory Systems &amp; Android App Development.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <Button asChild variant="outline" className="min-h-[44px] bg-card">
              <a href={`tel:+${STUDIO_INFO.devPhoneRaw}`}>
                <Phone className="mr-2 h-4 w-4 text-primary" />
                Call Dev Desk
              </a>
            </Button>
            <Button
              asChild
              className="min-h-[44px] bg-[#1E8E4E] hover:bg-[#197841] text-white"
            >
              <a
                href={`https://wa.me/${STUDIO_INFO.devPhoneRaw}?text=${encodeURIComponent('Namaste, I want to discuss Website / Software / Mobile App development.')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Dev
              </a>
            </Button>
          </div>
        </div>

        {/* Email, Social & Hours */}
        <div className="rounded-xl border border-border bg-card p-6 space-y-5">
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Email
              </p>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="text-sm font-semibold text-foreground hover:text-primary transition-colors break-all"
              >
                {STUDIO_INFO.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Instagram className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Instagram
              </p>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                {STUDIO_INFO.instagramHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Globe className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Developer Portfolio
              </p>
              <a
                href={STUDIO_INFO.developerPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                rishi-singh-portfolio.vercel.app
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="border-t border-border pt-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary font-semibold">
              <Clock className="h-4 w-4" />
              <span>Studio Hours</span>
            </div>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monday – Friday</span>
                <span className="font-semibold text-foreground">9:00 AM – 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Saturday</span>
                <span className="font-semibold text-foreground">10:00 AM – 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sunday</span>
                <span className="font-semibold text-foreground">By Appointment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
