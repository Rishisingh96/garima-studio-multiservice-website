import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="pt-24 pb-24 min-h-[75vh] flex items-center justify-center bg-background px-4">
      <div className="max-w-lg text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Compass className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            404 &bull; Page Not Found
          </p>
          <h1 className="font-serif text-4xl font-semibold text-foreground sm:text-5xl">
            We Couldn&apos;t Find That Page
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            The link may have moved during our studio redesign. Explore our 7 service divisions or
            return to the homepage.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/services">Explore Services</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
