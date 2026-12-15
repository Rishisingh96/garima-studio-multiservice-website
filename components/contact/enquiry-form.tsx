'use client'

import { useState } from 'react'
import { Send, MessageCircle, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { services, STUDIO_INFO } from '@/lib/data'
import { readInquiries, saveInquiries } from '@/lib/store'

interface EnquiryFormProps {
  defaultService?: string
  defaultPackage?: string
  compact?: boolean
}

export function EnquiryForm({
  defaultService = '',
  defaultPackage = '',
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [selectedService, setSelectedService] = useState(defaultService)
  const [message, setMessage] = useState(
    defaultPackage ? `Interested in package: ${defaultPackage}. ` : ''
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedData, setSubmittedData] = useState<{
    name: string
    phone: string
    service: string
    message: string
  } | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const selectedServiceObj = services.find((s) => s.title === selectedService)
  const targetWhatsappNumber =
    selectedServiceObj?.contactType === 'development'
      ? STUDIO_INFO.devPhoneRaw
      : STUDIO_INFO.studioPhoneRaw

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMsg('')

    const cleanName = name.trim()
    const cleanPhone = phone.trim()
    const cleanMessage = message.trim()

    if (!cleanName || !cleanPhone || !selectedService || !cleanMessage) {
      setErrorMsg('Please fill in your name, phone number, service, and requirements.')
      return
    }

    setIsSubmitting(true)

    const newInquiry = {
      id: Date.now().toString(),
      name: cleanName,
      phone: cleanPhone,
      service: selectedService,
      message: cleanMessage,
      createdAt: new Date().toISOString(),
      contacted: false,
    }

    saveInquiries([...readInquiries(), newInquiry])

    await new Promise((resolve) => setTimeout(resolve, 450))

    setIsSubmitting(false)
    setSubmittedData({
      name: cleanName,
      phone: cleanPhone,
      service: selectedService,
      message: cleanMessage,
    })
  }

  const handleReset = () => {
    setSubmittedData(null)
    setName('')
    setPhone('')
    setMessage('')
    setErrorMsg('')
  }

  if (submittedData) {
    const whatsappSummary = `Namaste Garima Studio!\nName: ${submittedData.name}\nPhone: ${submittedData.phone}\nService: ${submittedData.service}\nDetails: ${submittedData.message}`

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-primary/20 bg-secondary/60 p-6 md:p-8 text-center space-y-4"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-foreground">
          Enquiry Saved Successfully
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Thank you, <span className="font-semibold text-foreground">{submittedData.name}</span>.
          Your request for <span className="font-semibold text-foreground">{submittedData.service}</span> has
          been recorded. For the fastest reply, send this summary directly on WhatsApp:
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button asChild className="w-full sm:w-auto bg-[#1E8E4E] hover:bg-[#197841] text-white">
            <a
              href={`https://wa.me/${targetWhatsappNumber}?text=${encodeURIComponent(whatsappSummary)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Send on WhatsApp Now
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="w-full sm:w-auto"
          >
            Submit Another Enquiry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-4' : 'space-y-5'} noValidate>
      {errorMsg && (
        <div
          role="alert"
          className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-2.5 text-sm text-destructive"
        >
          {errorMsg}
        </div>
      )}

      <div className={compact ? 'grid gap-4 sm:grid-cols-2' : 'space-y-5'}>
        <div className="space-y-1.5">
          <Label htmlFor="enquiry-name">Your Name</Label>
          <Input
            id="enquiry-name"
            name="name"
            autoComplete="name"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-11 bg-background"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="enquiry-phone">Phone / WhatsApp Number</Label>
          <Input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g. 9838630282"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="h-11 bg-background"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="enquiry-service">Select Service Category</Label>
        <Select value={selectedService} onValueChange={setSelectedService} required>
          <SelectTrigger id="enquiry-service" className="h-11 bg-background">
            <SelectValue placeholder="Choose a service" />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => (
              <SelectItem key={service.id} value={service.title}>
                {service.title}
              </SelectItem>
            ))}
            <SelectItem value="Other / Custom Requirement">
              Other / Custom Requirement
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="enquiry-message">Project or Event Details</Label>
        <Textarea
          id="enquiry-message"
          name="message"
          placeholder="Share your event date, photo/banner details, or website/software requirements..."
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="bg-background"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <Button
          type="submit"
          size="lg"
          className="flex-1 min-h-[44px]"
          disabled={isSubmitting}
        >
          <Send className="mr-2 h-4 w-4" />
          {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          asChild
          className="min-h-[44px]"
        >
          <a
            href={`https://wa.me/${targetWhatsappNumber}?text=${encodeURIComponent(
              `Namaste Garima Studio!${selectedService ? ` I am interested in ${selectedService}.` : ''}${name ? ` Name: ${name}.` : ''}${message ? ` ${message}` : ''}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="mr-2 h-4 w-4 text-[#1E8E4E]" />
            Direct WhatsApp
          </a>
        </Button>
      </div>
    </form>
  )
}
