import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { EstimateCta, PageHero, ProjectLink } from "@/components/page-parts"
import { industries } from "@/lib/industries"
import { projects } from "@/lib/projects"
import { services } from "@/lib/services"
import { breadcrumbJsonLd } from "@/lib/site"

const relatedWork: Record<string, string[]> = {
  healthcare: ["maa-ahilya-bai-hospital"],
  "financial-services": ["taxall", "tradeneeti"],
  education: ["speaking-warrior", "tradeneeti"],
}

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const industry = industries.find((i) => i.slug === slug)
  if (!industry) return {}
  return {
    title: `${industry.name} Software Development`,
    description: `${industry.description} Nikosta builds custom software, web and mobile apps for ${industry.name.toLowerCase()} clients worldwide.`,
  }
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params
  const industry = industries.find((i) => i.slug === slug)

  if (!industry) {
    notFound()
  }

  const work = projects.filter((project) => relatedWork[slug]?.includes(project.slug))
  const relatedServices = services.filter((service) => service.industrySlugs.includes(slug))

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: industry.name, path: `/industries/${industry.slug}` }])} />

      <PageHero title={`${industry.name} software development`} back={{ href: "/#industries", label: "All industries" }}>
        <p className="lede">{industry.description}</p>
        <Link href="/contact#estimate" className="btn">
          Get a free estimate
        </Link>
      </PageHero>

      <section className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <p className="text-xl text-slate">{industry.longDescription}</p>
          <Image
            src={industry.image}
            alt=""
            width={1200}
            height={800}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[3/2] w-full rounded-md object-cover"
          />
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <h2 className="h-section">What we can build</h2>
            <ul className="mt-8 grid gap-x-10 border-t border-ink/20 sm:grid-cols-2">
              {industry.solutions.map((solution) => (
                <li key={solution} className="border-b border-ink/20 py-4 text-xl font-medium">
                  {solution}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-section">What it helps with</h2>
            <ul className="mt-8 space-y-3 text-slate">
              {industry.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
            <h3 className="h-item mt-10">Technologies</h3>
            <p className="mt-2 text-slate">{industry.technologies.join(", ")}</p>
          </div>
        </div>
      </section>

      {work.length > 0 && (
        <section className="section pb-0 md:pb-0">
          <div className="wrap">
            <h2 className="h-section">Our work in {industry.name.toLowerCase()}</h2>
            <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
              {work.map((project) => (
                <ProjectLink key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="h-section">Related services</h2>
          <ul className="space-y-3 text-xl lg:pt-3">
            {relatedServices.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="link">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EstimateCta />
    </>
  )
}
