import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ExternalLink, Clock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import { projects } from "@/lib/projects"
import { breadcrumbJsonLd } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: `${project.title} Case Study`,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ])}
      />
      {/* Hero Section */}
      <section className="w-full pt-20 py-12 md:py-24 bg-gray-50">
        <div className="container px-4 md:px-6">
          <Link href="/portfolio">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>

          {/* Development Status Alert */}
          {project.status === "development" && (
            <div className="mb-6 rounded-lg border border-orange-200 bg-orange-50 p-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                <h3 className="font-semibold text-orange-800">Project in Development</h3>
              </div>
              <p className="mt-2 text-sm text-orange-700">
                This project is currently under active development. Features and design may change as we continue to
                build and improve the platform. The preview link shows the current development progress.
              </p>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">{project.title}</h1>
                  {project.status === "development" && (
                    <div className="flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-800 border border-orange-200">
                      <Clock className="h-4 w-4" />
                      In Development
                    </div>
                  )}
                </div>
                <p className="text-gray-500">{project.category}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Client:</span>
                  <span>{project.client}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Year:</span>
                  <span>{project.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Status:</span>
                  <span
                    className={
                      project.status === "development" ? "text-orange-600 font-medium" : "text-green-600 font-medium"
                    }
                  >
                    {project.status === "development" ? "🚧 Active Development" : "✅ Completed"}
                  </span>
                </div>
              </div>
              <p className="text-gray-700">{project.description}</p>

              {/* Visit Website Button */}
              {project.websiteUrl && (
                <div className="pt-4">
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium shadow transition-colors focus-visible:outline-none focus-visible:ring-1 ${
                      project.status === "development"
                        ? "bg-orange-600 text-white hover:bg-orange-700 focus-visible:ring-orange-950"
                        : "bg-green-600 text-white hover:bg-green-700 focus-visible:ring-green-950"
                    }`}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {project.status === "development" ? "Preview Development Site" : "Visit Live Website"}
                  </a>
                </div>
              )}
            </div>
            <div className="flex items-center justify-center">
              <Image
                src={project.images[0]}
                alt={`${project.title} website screenshot`}
                width={800}
                height={600}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Details Section */}
      <section className="w-full py-12 md:py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">
                  {project.status === "development" ? "The Challenge We're Solving" : "The Challenge"}
                </h2>
                <p className="text-gray-700">{project.challenge}</p>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">
                  {project.status === "development" ? "Our Development Approach" : "Our Solution"}
                </h2>
                <p className="text-gray-700">{project.solution}</p>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">
                  {project.status === "development" ? "Expected Results & Progress" : "The Results"}
                </h2>
                <p className="text-gray-700">{project.results}</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center rounded-md bg-gray-100 px-3 py-1 text-sm font-medium text-gray-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold py-6">
                  {project.status === "development" ? "Development Preview Gallery" : "Project Gallery"}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.images.slice(1).map((image, index) => (
                    <Image
                      key={index}
                      src={image}
                      alt={`${project.title} screenshot ${index + 2}`}
                      width={400}
                      height={300}
                      className="rounded-lg object-cover"
                    />
                  ))}
                </div>
              </div>

              {/* Another Visit Website Button */}
              {project.websiteUrl && (
                <div className="pt-4">
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center rounded-md border px-6 py-3 text-sm font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 ${
                      project.status === "development"
                        ? "border-orange-600 bg-transparent text-orange-600 hover:bg-orange-50 focus-visible:ring-orange-950"
                        : "border-green-600 bg-transparent text-green-600 hover:bg-green-50 focus-visible:ring-green-950"
                    }`}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {project.status === "development" ? "View Development Progress" : "Explore Live Project"}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 bg-gray-50">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
              {project.status === "development" ? "Want a Similar Project?" : "Interested in working with us?"}
            </h2>
            <p className="mx-auto max-w-[600px] text-gray-500 md:text-xl">
              {project.status === "development"
                ? "We're actively developing innovative solutions like this. Let's discuss how we can create something amazing for your business too."
                : "Let's discuss your project and see how we can help bring your vision to life."}
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm space-y-2">
            <Link href="/contact">
              <Button className="w-full" size="lg">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
