import Image from "next/image"
import { ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section id="contact" className="bg-background pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl bg-secondary md:grid-cols-2">
          <div className="relative min-h-64">
            <Image
              src="/images/cta-armchair.png"
              alt="Navy blue velvet armchair beside a potted plant"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
            <p className="text-xs font-semibold tracking-[0.25em] text-navy/60">
              LET&apos;S DESIGN YOUR DREAM SPACE
            </p>
            <h2 className="text-balance font-serif text-3xl text-navy sm:text-4xl">
              Ready to Transform Your Space?
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Book a consultation with our expert designers and take the first
              step towards your dream interior.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button className="h-12 rounded-md bg-navy px-6 text-navy-foreground hover:bg-navy/90">
                Book a Consultation
                <ArrowRight className="size-4" />
              </Button>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 font-medium text-navy"
              >
                <Phone className="size-4 text-gold" />
                +91 98765 43210
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
