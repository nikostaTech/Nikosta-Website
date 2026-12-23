import Image from "next/image"
import Link from "next/link"
import { services } from "@/lib/services"
import { site } from "@/lib/site"

const social = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/nikosta" },
  { name: "Instagram", href: "https://www.instagram.com/nikosta__" },
  { name: "X", href: "https://x.com/Nikosta_tech" },
  { name: "GitHub", href: "https://github.com/nikostaTech" },
]

const company = [
  { name: "Our work", href: "/portfolio" },
  { name: "All services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function SiteFooter() {
  const link = "inline-block py-1 text-dye-soft hover:text-white"
  return (
    <footer className="on-dye bg-dye-deep py-16 text-white">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1.2fr_1fr_1.2fr]">
          <div>
            <Image src="/Logoico.png" alt="Nikosta" width={140} height={40} className="h-10 w-auto" />
            <p className="mt-5 max-w-[17rem] text-dye-soft">Web, app and software development for businesses worldwide.</p>
          </div>
          <div>
            <h2 className="font-semibold">Services</h2>
            <ul className="mt-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={link}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold">Company</h2>
            <ul className="mt-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold">Get in touch</h2>
            <ul className="mt-3">
              <li>
                <a href={`mailto:${site.email}`} className={link}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone}`} className={link}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="py-1 text-dye-soft">Delta 2, Greater Noida, Uttar Pradesh, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-base text-dye-soft">
          <p>© {new Date().getFullYear()} Nikosta</p>
          <ul className="flex flex-wrap gap-x-6">
            {social.map((item) => (
              <li key={item.name}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
