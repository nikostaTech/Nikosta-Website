import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import { JsonLd } from "@/components/json-ld"
import { EstimateCta, PageHero, ProjectLink } from "@/components/page-parts"
import { listedProjects, projectKind, projectName, projects } from "@/lib/projects"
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

  const inDevelopment = project.status === "development"
  const story = [
    { title: "The challenge", text: project.challenge },
    { title: inDevelopment ? "What we are building" : "What we built", text: project.solution },
    { title: inDevelopment ? "What it will do" : "The result", text: project.results },
  ]
  const position = listedProjects.findIndex((p) => p.slug === project.slug)
  const more = [1, 2].map((step) => listedProjects[(position + step + listedProjects.length) % listedProjects.length])

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ])}
      />

      <PageHero title={projectName(project)} back={{ href: "/portfolio", label: "All projects" }}>
        <p className="lede">{project.description}</p>
        {project.websiteUrl && (
          <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className="btn">
            {inDevelopment ? "Open the preview site" : "Visit the live site"}
          </a>
        )}
      </PageHero>

      <div className="bg-[linear-gradient(theme(colors.dye.DEFAULT)_50%,transparent_50%)]">
        <div className="wrap">
          <Image
            src={project.images[0]}
            alt={`${projectName(project)} website home page`}
            width={1600}
            height={900}
            priority
            sizes="(min-width: 1312px) 1216px, 100vw"
            className="w-full rounded-md border border-ink/10"
          />
        </div>
      </div>

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 self-start lg:grid-cols-1">
            {[
              ["Project", projectKind(project)],
              ["Built for", project.client],
              ["Year", project.year],
              ["Status", inDevelopment ? "In development" : "Completed"],
              ["Technologies", project.technologies.join(", ")],
            ].map(([term, detail]) => (
              <div key={term}>
                <dt className="font-semibold">{term}</dt>
                <dd className="text-slate">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-12">
            {story.map((part) => (
              <div key={part.title}>
                <h2 className="h-section">{part.title}</h2>
                <p className="mt-4 max-w-[44rem] text-xl text-slate">{part.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="wrap mt-16 grid gap-6 md:grid-cols-2">
          {project.images.slice(1).map((image, index) => (
            <Image
              key={image}
              src={image}
              alt={`${projectName(project)} website, screen ${index + 2}`}
              width={1600}
              height={900}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="w-full rounded-md border border-ink/10"
            />
          ))}
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap">
          <h2 className="h-section">More of our work</h2>
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {more.map((item) => (
              <ProjectLink key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <EstimateCta title="Want something like this?" href={`/contact?like=${project.slug}#estimate`} />
    </>
  )
}
