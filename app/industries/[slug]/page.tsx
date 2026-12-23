import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedBackground } from "@/components/animated-background"
import { JsonLd } from "@/components/json-ld"
import { industries } from "@/lib/industries"
import { breadcrumbJsonLd } from "@/lib/site"
import { cn } from "@/lib/utils"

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

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd data={breadcrumbJsonLd([{ name: industry.name, path: `/industries/${industry.slug}` }])} />
      {/* Hero Section */}
      <section className="w-full py-24 lg:py-32 bg-black text-white relative overflow-hidden">
        <AnimatedBackground className="opacity-30" />

        {/* Decorative elements */}
        <div className={`absolute inset-0 bg-gradient-to-br ${industry.color} opacity-10 mix-blend-overlay`}></div>
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>

        <div className="container relative z-10 px-4 md:px-6">
          <Link href="/#industries">
            <Button variant="ghost" className="mb-8 bg-white/10 text-white hover:bg-white/20 hover:text-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>

          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div>
              <Badge className={cn("px-4 py-1.5 text-base mb-6 bg-gradient-to-r text-white", industry.color)}>
                Industry Solutions
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4">{industry.name} Software Development</h1>
              <div className="h-1 w-32 bg-white/50 rounded-full mb-6"></div>
              <p className="text-xl text-gray-300 mb-8">{industry.description}</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <Button className={cn("bg-gradient-to-r text-white", industry.color)}>
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-64 md:h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={industry.image || `/placeholder.svg?height=600&width=800&text=${industry.name}`}
                alt={`${industry.name} technology`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-tr ${industry.color} opacity-30 mix-blend-overlay`}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="w-full py-16 bg-white">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Overview</h2>
            <p className="text-gray-700 text-lg mb-8">{industry.longDescription}</p>

            <h3 className="text-2xl font-bold mb-4">Key Technologies</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {industry.technologies.map((tech) => (
                <span
                  key={tech}
                  className={cn(
                    "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
                    industry.bgColor,
                    industry.textColor,
                  )}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className={cn("w-full py-16", industry.bgColor)}>
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our {industry.name} Solutions</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              We offer comprehensive technology solutions tailored to the unique needs of the{" "}
              {industry.name.toLowerCase()} industry.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industry.solutions.map((solution, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className={cn("h-12 w-12 rounded-full flex items-center justify-center mb-4", industry.bgColor)}>
                  <Check className={cn("h-6 w-6", industry.textColor)} />
                </div>
                <h3 className="text-lg font-bold mb-2">{solution}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full py-16 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Key Benefits</h2>
              <ul className="space-y-4">
                {industry.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <div
                      className={cn(
                        "mr-3 h-6 w-6 mt-0.5 flex-shrink-0 rounded-full flex items-center justify-center",
                        "bg-gradient-to-r text-white",
                        industry.color,
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/contact">
                  <Button className={cn("bg-gradient-to-r text-white", industry.color)}>
                    Discuss Your Project
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden shadow-xl">
              <Image
                src={
                  industry.caseStudyImage ||
                  industry.image ||
                  `/placeholder.svg?height=600&width=800&text=${industry.name || "/placeholder.svg"}`
                }
                alt={`${industry.name} Benefits`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-tr ${industry.color} opacity-30 mix-blend-overlay`}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 bg-black text-white">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your {industry.name} Business?</h2>
          <p className="max-w-2xl mx-auto text-gray-300 mb-8">
            Let's discuss how our technology solutions can help you overcome challenges and achieve your business goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button className={cn("bg-gradient-to-r text-white", industry.color)}>
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            
          </div>
        </div>
      </section>
    </div>
  )
}
