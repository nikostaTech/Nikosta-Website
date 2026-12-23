import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { PremiumBackButton } from "@/components/premium-back-button"
import { Button } from "@/components/ui/button"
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

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <PremiumBackButton href="/services" />

      <section className="w-full mt-16 pt-24 pb-12 sm:pt-28 md:pt-32 md:pb-24 bg-gradient-to-b from-black via-primary-900 to-secondary-800 text-gray-300">
        <div className="container px-4 md:px-6">
          <div className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
            <h1 className="text-3xl font-bold tracking-tighter text-balance text-white sm:text-5xl">
              {service.heading}
            </h1>
            <p className="text-pretty md:text-xl/relaxed">{service.intro}</p>
            <Button asChild size="lg" className="bg-white text-black hover:bg-gray-200">
              <Link href="/contact">
                Get a free estimate
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-white">
        <div className="container px-4 md:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tighter">What we offer</h2>
          <div className="mx-auto grid max-w-5xl gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {service.offerings.map((offering) => (
              <div key={offering.title} className="rounded-lg border p-6 shadow-sm">
                <h3 className="text-lg font-bold">{offering.title}</h3>
                <p className="mt-2 text-gray-600">{offering.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tighter">When to talk to us</h2>
              <ul className="mt-6 space-y-3">
                {service.goodFit.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-black" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tighter">Technologies we use</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {service.technologies.map((technology) => (
                  <li key={technology} className="rounded-md border bg-white px-3 py-1 text-sm font-medium">
                    {technology}
                  </li>
                ))}
              </ul>
              <h2 className="mt-10 text-xl font-bold">Industries we build for</h2>
              <ul className="mt-4 space-y-2">
                {relatedIndustries.map((industry) => (
                  <li key={industry.slug}>
                    <Link href={`/industries/${industry.slug}`} className="text-blue-600 hover:text-blue-700">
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
        <section className="w-full py-12 md:py-24 bg-white">
          <div className="container px-4 md:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tighter">Related work</h2>
            <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-6 pt-12">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="w-full overflow-hidden rounded-lg border shadow-sm transition-shadow hover:shadow-lg sm:w-[calc(50%-0.75rem)]"
                >
                  <Image
                    src={project.images[0]}
                    alt={`${project.title} website screenshot`}
                    width={600}
                    height={338}
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold">{project.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{project.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="w-full py-12 md:py-24 bg-gray-50">
        <div className="container px-4 md:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tighter">Common questions</h2>
          <dl className="mx-auto max-w-3xl space-y-8 pt-12">
            {service.faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="text-lg font-bold">{faq.question}</dt>
                <dd className="mt-2 text-gray-700">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-black text-white">
        <div className="container px-4 text-center md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Tell us about your project</h2>
          <p className="mx-auto mt-4 max-w-[600px] text-gray-400 md:text-xl/relaxed">
            Describe what you need and we will reply with questions, ideas and a free estimate.
          </p>
          <Button asChild size="lg" className="mt-8 bg-white text-black hover:bg-gray-200">
            <Link href="/contact">
              Contact us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
