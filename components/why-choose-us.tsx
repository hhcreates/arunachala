import {
  BadgeCheck,
  CalendarClock,
  FileText,
  Headphones,
  PenTool,
  UserRound,
} from "lucide-react"

const features = [
  {
    icon: UserRound,
    title: "Client-Centric Approach",
    description: "We listen, understand and design around you.",
  },
  {
    icon: PenTool,
    title: "Creative & Functional Designs",
    description: "A perfect blend of aesthetics and practicality.",
  },
  {
    icon: BadgeCheck,
    title: "Quality & Detail Oriented",
    description: "We never compromise on quality and finish.",
  },
  {
    icon: FileText,
    title: "Timely Delivery",
    description: "We value your time and ensure on-time delivery.",
  },
  {
    icon: CalendarClock,
    title: "Transparent Pricing",
    description: "Honest quotes with no hidden surprises.",
  },
  {
    icon: Headphones,
    title: "After-Sales Support",
    description: "We're with you even after the project is done.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="mt-24 bg-navy py-20 text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-gold">
          WHY CHOOSE US
        </p>
        <h2 className="mt-4 max-w-lg text-balance font-serif text-3xl sm:text-4xl">
          Designing with Passion, Delivering with Precision
        </h2>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-white/15">
          {features.map((feature) => (
            <div key={feature.title} className="lg:px-4">
              <feature.icon className="size-8 text-navy-foreground" strokeWidth={1.5} />
              <h3 className="mt-4 text-sm font-semibold">{feature.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-navy-foreground/60">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
