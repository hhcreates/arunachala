import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  { image: "/images/portfolio-1.png", alt: "Modern living room with wall-mounted TV" },
  { image: "/images/portfolio-2.png", alt: "Luxurious modern bedroom with cove lighting" },
  { image: "/images/portfolio-3.png", alt: "Elegant dining room with pendant lights" },
  { image: "/images/portfolio-4.png", alt: "Modern kitchen with island and bar stools" },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-gold">
          OUR PORTFOLIO
        </p>
        <h2 className="mt-4 font-serif text-3xl text-navy sm:text-4xl">
          Spaces We&apos;ve Brought to Life
        </h2>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group overflow-hidden rounded-xl shadow-sm"
            >
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.alt}
                width={400}
                height={480}
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 lg:h-80"
              />
            </div>
          ))}
        </div>

        <Button className="mt-12 h-12 rounded-md bg-navy px-6 text-navy-foreground hover:bg-navy/90">
          View Full Portfolio
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </section>
  )
}
