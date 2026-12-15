'use client'

import { useState } from 'react'
import { MessageCircle, Camera, Code2, X, Phone } from 'lucide-react'
import { STUDIO_INFO } from '@/lib/data'
import { cn } from '@/lib/utils'

export function WhatsAppButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Desktop Floating WhatsApp Desk Chooser */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col items-end gap-3">
        {open && (
          <div
            role="dialog"
            aria-label="Choose WhatsApp enquiry desk"
            className="w-72 rounded-lg border border-border bg-card p-3.5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-2 mb-2.5">
              <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                WhatsApp Enquiry
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="rounded-sm p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2">
              <a
                href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I want to enquire about Photography / Videography / Cards / Printing services.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-md border border-border p-2.5 transition-colors hover:border-primary hover:bg-secondary"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-primary">
                  <Camera className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground leading-tight">
                    Studio &amp; Events Desk
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Photo, Wedding, Cards &bull; 9838630282
                  </p>
                </div>
              </a>

              <a
                href={`https://wa.me/${STUDIO_INFO.devPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I want to discuss Website / Software / Mobile App development.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-md border border-border p-2.5 transition-colors hover:border-primary hover:bg-secondary"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-accent/20 text-foreground">
                  <Code2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground leading-tight">
                    Website &amp; Software Desk
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Web, ERP, Billing, Apps &bull; 7800017055
                  </p>
                </div>
              </a>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Contact Garima Studio on WhatsApp"
          className={cn(
            'flex h-14 items-center gap-2.5 rounded-full bg-[#1E8E4E] px-5 text-white shadow-lg transition-transform hover:scale-105',
            open && 'ring-2 ring-accent ring-offset-2'
          )}
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span className="text-sm font-semibold">WhatsApp</span>
        </button>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 backdrop-blur-md px-3 py-2.5 md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:+${STUDIO_INFO.studioPhoneRaw}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-primary/30 bg-card px-3 text-xs font-semibold text-foreground active:bg-secondary"
          >
            <Phone className="h-4 w-4 text-primary" />
            Call Studio
          </a>
          <a
            href={`https://wa.me/${STUDIO_INFO.studioPhoneRaw}?text=${encodeURIComponent('Namaste Garima Studio, I would like to enquire about your services.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1E8E4E] px-3 text-xs font-semibold text-white active:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Enquiry
          </a>
        </div>
      </div>
    </>
  )
}
