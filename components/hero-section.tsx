import Image from "next/image"
import { ArrowRight, Award, Building2, Smile } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { icon: Award, value: "10+", label: "Years of Experience" },
  { icon: Building2, value: "500+", label: "Projects Completed" },
  { icon: Smile, value: "100%", label: "Client Satisfaction" },
]

export function HeroSection() {
  return (
    <section id="home" className="relative bg-secondary pt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-28 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pt-16">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.25em] text-navy/60">
            DESIGNING SPACES. ELEVATING LIVES.
          </p>
          <h1 className="mt-5 text-balance font-serif text-4xl leading-tight text-navy sm:text-5xl lg:text-6xl">
            Beautiful Interiors, Thoughtfully Crafted
          </h1>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            At Mani&apos;s Interiors, we blend creativity, functionality and
            elegance to design spaces that reflect your style and enhance
            everyday living.
          </p>
          <Button className="mt-8 h-12 rounded-md bg-navy px-6 text-navy-foreground hover:bg-navy/90">
            Book a Consultation
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/hero-living-room.png"
              alt="Elegant modern living room with beige sectional sofa and navy accents"
              width={900}
              height={680}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="mx-auto -mb-16 max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 grid grid-cols-1 gap-6 rounded-2xl bg-card p-6 shadow-lg sm:grid-cols-3 sm:gap-2 sm:p-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-center gap-3 sm:justify-start"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-gold">
                <stat.icon className="size-5" />
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold text-navy">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
