import { Globe, Mail, MapPin, Phone, Send, Share2 } from "lucide-react"

const quickLinks = [
  "Home",
  "About Us",
  "Services",
  "Portfolio",
  "Process",
  "Testimonials",
  "Contact",
]

const services = [
  "Residential Interior",
  "Commercial Interior",
  "Renovation",
  "Space Planning",
  "Furniture & Decor",
  "Lighting Design",
]

const socialLinks = [
  { icon: Share2, label: "Social" },
  { icon: Globe, label: "Website" },
  { icon: Mail, label: "Email" },
  { icon: Send, label: "Message" },
]

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-serif text-2xl font-semibold">Mani&apos;s</p>
          <p className="text-[0.65rem] font-medium tracking-[0.35em] text-navy-foreground/70">
            INTERIORS
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-foreground/60">
            Creating timeless interiors that inspire and elevate the way you
            live and work.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="flex size-9 items-center justify-center rounded-full bg-white/10 text-navy-foreground transition-colors hover:bg-gold hover:text-navy"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-navy-foreground/60">
            {quickLinks.map((link) => (
              <li key={link}>
                <a href="#" className="transition-colors hover:text-gold">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Services</h3>
          <ul className="mt-5 space-y-3 text-sm text-navy-foreground/60">
            {services.map((service) => (
              <li key={service}>
                <a href="#" className="transition-colors hover:text-gold">
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Contact Us</h3>
          <ul className="mt-5 space-y-4 text-sm text-navy-foreground/60">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>123, Design Street, Chennai, Tamil Nadu, 600001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-gold" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-gold" />
              <span>hello@manisinteriors.com</span>
            </li>
            <li className="flex items-center gap-3">
              <Globe className="size-4 shrink-0 text-gold" />
              <span>www.manisinteriors.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-navy-foreground/50 sm:px-6 lg:px-8">
          © 2025 Mani&apos;s Interiors. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}
