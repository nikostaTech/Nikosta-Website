import type { Metadata } from "next"
import Link from "next/link"
import { EstimateCta, PageHero } from "@/components/page-parts"
import { process } from "@/lib/process"
import { services } from "@/lib/services"

export const metadata: Metadata = {
  title: "Web, App & Software Development Services",
  description:
    "Custom websites, iOS and Android apps, business software, cloud and data analytics services from Nikosta, for clients worldwide. Get a free project estimate.",
}

export default function ServicesPage() {
  const technologies = [...new Set(services.flatMap((service) => service.technologies))]

  return (
    <>
      <PageHero title="Web, app and software development services">
        <p className="lede">
          Start with one piece or hand us the whole project. The same team can design it, build it and keep it running.
        </p>
      </PageHero>

      <div className="wrap">
        {services.map((service) => (
          <section
            key={service.slug}
            className="grid gap-8 border-b border-ink/20 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20"
          >
            <div>
              <h2 className="h-section">{service.name}</h2>
              <p className="mt-5 max-w-[36rem] text-slate">{service.intro}</p>
              <Link href={`/services/${service.slug}`} className="link mt-7 inline-block">
                More about {service.name.toLowerCase()}
              </Link>
            </div>
            <ul className="grid content-start gap-x-8 gap-y-3 sm:grid-cols-2 lg:pt-3">
              {service.offerings.map((offering) => (
                <li key={offering.title} className="font-medium">
                  {offering.title}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="section">
        <div className="wrap">
          <h2 className="h-section">How a project runs</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden className="h-section bar inline-block min-w-[3.5rem] text-dye">
                  {index + 1}
                </span>
                <h3 className="h-item mt-5">{step.title}</h3>
                <p className="mt-2 text-slate">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="h-section">Technologies we use</h2>
          <p className="text-2xl font-medium leading-relaxed text-dye">{technologies.join(", ")}</p>
        </div>
      </section>

      <EstimateCta />
    </>
  )
}
