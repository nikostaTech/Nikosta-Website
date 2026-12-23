import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { EstimateCta, Faqs, PageHero, ProjectLink } from "@/components/page-parts"
import { industries } from "@/lib/industries"
import { projects } from "@/lib/projects"
import { services } from "@/lib/services"
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) return {}
  return { title: service.metaTitle, description: service.metaDescription }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)

  if (!service) {
    notFound()
  }

  const relatedProjects = projects.filter((project) => service.projectSlugs.includes(project.slug))
  const relatedIndustries = industries.filter((industry) => service.industrySlugs.includes(industry.slug))

  const estimateHref = `/contact?need=${service.slug}#estimate`

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />

      <PageHero title={service.heading} back={{ href: "/services", label: "All services" }}>
        <p className="lede">{service.intro}</p>
        <Link href={estimateHref} className="btn">
          Get a free estimate
        </Link>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <h2 className="h-section">What we offer</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {service.offerings.map((offering) => (
              <li key={offering.title} className="border-t-2 border-dye pt-5">
                <h3 className="h-item">{offering.title}</h3>
                <p className="mt-2 text-slate">{offering.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="h-section">When to talk to us</h2>
            <ul className="mt-8 border-t border-ink/20">
              {service.goodFit.map((item) => (
                <li key={item} className="border-b border-ink/20 py-4 text-xl font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-10 lg:pt-3">
            <div>
              <h2 className="h-item">Technologies we use</h2>
              <p className="mt-3 text-slate">{service.technologies.join(", ")}</p>
            </div>
            <div>
              <h2 className="h-item">Industries we build for</h2>
              <ul className="mt-3 space-y-2">
                {relatedIndustries.map((industry) => (
                  <li key={industry.slug}>
                    <Link href={`/industries/${industry.slug}`} className="link">
                      {industry.name} software development
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="section pb-0 md:pb-0">
          <div className="wrap">
            <h2 className="h-section">Related work</h2>
            <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <ProjectLink key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="h-section">Common questions</h2>
          <Faqs items={service.faqs} />
        </div>
      </section>

      <EstimateCta href={estimateHref} />
    </>
  )
}
