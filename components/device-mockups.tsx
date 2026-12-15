'use client'

import {
  MapPin,
  Calendar,
  Share2,
  PackageCheck,
  Receipt,
  Store,
  Smartphone,
  ShieldCheck,
  Globe,
  BarChart3,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function StaticWebsiteMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-border bg-card text-foreground shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border bg-secondary px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </div>
        <div className="flex items-center gap-1.5 rounded border border-border bg-card px-3 py-0.5 text-[11px] font-mono text-foreground">
          <Globe className="h-3 w-3 text-primary" />
          <span>yourbusiness.in</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">
          Static
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="rounded-md border border-border bg-secondary/50 p-4 space-y-2">
          <span className="inline-block rounded bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
            FAST &amp; SEO READY
          </span>
          <p className="font-serif text-lg font-bold text-foreground">
            Clean Business Website
          </p>
          <p className="text-xs text-muted-foreground">
            Mobile-first showcase with Google Maps &amp; instant WhatsApp lead capture.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['Services', 'Google Maps', 'Mobile Ready'].map((item) => (
            <div
              key={item}
              className="rounded border border-border bg-background p-2.5 text-center"
            >
              <CheckCircle2 className="mx-auto h-3.5 w-3.5 text-primary mb-1" />
              <p className="text-[11px] font-semibold text-foreground">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DynamicAdminMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-border bg-card text-foreground shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border bg-secondary px-4 py-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          <span className="font-mono text-[11px] text-foreground font-medium">
            /admin-panel
          </span>
        </div>
        <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
          Dynamic + CMS
        </span>
      </div>

      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-foreground">
            Admin Content &amp; Lead Manager
          </p>
          <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
            Live Sync
          </span>
        </div>
        <div className="space-y-2">
          {[
            { label: 'Service Packages & Pricing', status: 'Editable' },
            { label: 'Photo Gallery & Editions', status: 'Published' },
            { label: 'Customer Enquiry Inbox', status: 'Active' },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded border border-border bg-background px-3 py-2"
            >
              <span className="text-xs font-medium text-foreground">
                {row.label}
              </span>
              <span className="font-mono text-[10px] font-semibold text-primary">
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SoftwareDashboardMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border border-border bg-card text-foreground shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border bg-secondary px-4 py-2.5">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-3.5 w-3.5 text-primary" />
          <span className="font-mono text-[11px] text-foreground font-medium">
            ERP &bull; Billing &bull; Multi-Store
          </span>
        </div>
        <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
          Business Suite
        </span>
      </div>

      <div className="p-5 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded border border-border bg-background p-3">
            <Receipt className="h-4 w-4 text-primary mb-1" />
            <p className="text-xs font-bold text-foreground">Billing</p>
            <p className="text-[10px] text-muted-foreground">GST Invoices</p>
          </div>
          <div className="rounded border border-border bg-background p-3">
            <PackageCheck className="h-4 w-4 text-emerald-700 mb-1" />
            <p className="text-xs font-bold text-foreground">Inventory</p>
            <p className="text-[10px] text-muted-foreground">Stock Alerts</p>
          </div>
          <div className="rounded border border-border bg-background p-3">
            <Store className="h-4 w-4 text-blue-700 mb-1" />
            <p className="text-xs font-bold text-foreground">Multi-Store</p>
            <p className="text-[10px] text-muted-foreground">Branch Sync</p>
          </div>
        </div>
        <div className="flex items-center justify-between rounded border border-border bg-secondary/50 px-3 py-2 text-xs">
          <span className="font-medium text-foreground">Sales, Purchase &amp; Ledgers</span>
          <span className="font-mono text-[10px] font-semibold text-emerald-800">
            RBAC + JWT Secured
          </span>
        </div>
      </div>
    </div>
  )
}

export function AndroidAppMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border-2 border-foreground/20 bg-card text-foreground shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border bg-secondary px-4 py-2 text-[10px] font-mono text-foreground font-semibold">
        <span>Android App</span>
        <Smartphone className="h-3.5 w-3.5 text-primary" />
      </div>

      <div className="p-4 space-y-3">
        <div className="rounded-md bg-primary p-3 text-primary-foreground">
          <p className="font-mono text-[9px] uppercase tracking-wider text-accent">
            Custom Business App
          </p>
          <p className="text-sm font-semibold mt-0.5">
            Orders, Billing &amp; Alerts
          </p>
        </div>

        <div className="space-y-1.5">
          {[
            'Customer Booking & Orders',
            'Staff & Field Reporting',
            'Live Stock & Price Lookup',
            'Instant WhatsApp Receipts',
          ].map((feat) => (
            <div
              key={feat}
              className="flex items-center gap-2 rounded border border-border bg-background px-2.5 py-1.5 text-[11px]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="font-medium text-foreground">{feat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DigitalWeddingInviteMockup({
  className,
}: {
  className?: string
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border-2 border-primary/30 bg-card p-5 text-center text-foreground shadow-sm',
        className
      )}
    >
      <div className="border border-accent rounded-lg bg-background p-4 space-y-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary font-semibold">
          Sample Digital Invite
        </p>
        <p lang="hi" className="text-xs text-primary font-semibold">
          शुभ विवाह निमंत्रण
        </p>
        <h4 className="font-serif text-2xl font-bold text-foreground leading-tight">
          Animated Wedding Invitation
        </h4>
        <p className="text-[11px] text-muted-foreground">
          Ceremony Schedule &bull; Family Welcome &bull; Music
        </p>

        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {[
            { num: '12', label: 'Days' },
            { num: '08', label: 'Hours' },
            { num: '45', label: 'Mins' },
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded border border-border bg-card py-1.5"
            >
              <span className="block font-serif text-lg font-bold text-primary leading-none">
                {unit.num}
              </span>
              <span className="block font-mono text-[9px] uppercase text-muted-foreground mt-0.5">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1.5 pt-2 text-[10px] font-semibold text-foreground">
          <div className="flex flex-col items-center gap-1 rounded border border-border bg-card p-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <span>Maps Pin</span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded border border-border bg-card p-1.5">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            <span>Calendar</span>
          </div>
          <div className="flex flex-col items-center gap-1 rounded border border-border bg-card p-1.5">
            <Share2 className="h-3.5 w-3.5 text-primary" />
            <span>WhatsApp</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 pt-1 text-[10px] font-mono text-muted-foreground">
          <Clock className="h-3 w-3 text-primary" />
          <span>Interactive Web &amp; Video Formats</span>
        </div>
      </div>
    </div>
  )
}
