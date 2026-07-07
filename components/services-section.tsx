import Image from "next/image"
import { ArrowRight, Building2, Hammer, Home } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Residential",
    description:
      "We design beautiful, functional homes that reflect your personality and lifestyle.",
    image: "/images/service-residential.png",
    alt: "Cozy residential living room interior",
  },
  {
    icon: Building2,
    title: "Commercial",
    description:
      "Creating inspiring workspaces that enhance productivity and leave a lasting impression.",
    image: "/images/service-commercial.png",
    alt: "Modern commercial office workspace interior",
  },
  {
    icon: Hammer,
    title: "Renovation",
    description:
      "Transforming existing spaces with smart designs and quality craftsmanship.",
    image: "/images/service-renovation.png",
    alt: "Renovated modern kitchen interior",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-background pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-gold">
          OUR SERVICES
        </p>
        <h2 className="mt-4 max-w-md text-balance font-serif text-3xl text-navy sm:text-4xl">
          End-to-End Interior Design Solutions
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.alt}
                  width={500}
                  height={300}
                  className="h-52 w-full object-cover"
                />
                <span className="absolute -bottom-6 left-6 flex size-14 items-center justify-center rounded-full bg-navy text-navy-foreground shadow-md">
                  <service.icon className="size-6" />
                </span>
              </div>
              <div className="px-6 pb-6 pt-10">
                <h3 className="font-serif text-xl text-navy">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-navy transition-colors hover:text-gold"
                >
                  Explore More
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
