import type { Metadata } from "next"
import { EstimateCta, PageHero, ProjectLink } from "@/components/page-parts"
import { listedProjects } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Web & App Development Portfolio",
  description:
    "Websites and software built by Nikosta for healthcare, finance, education and restaurant clients. See the challenge, solution and technology behind each project.",
}

const order = [
  "chilli-restaurant",
  "maa-ahilya-bai-hospital",
  "taxall",
  "tradeneeti",
  "speaking-warrior",
  "manglam-event",
  "ms-video",
]

export default function PortfolioPage() {
  const projects = [...listedProjects].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))

  return (
    <>
      <PageHero title="Websites and software we have built">
        <p className="lede">
          A restaurant, a hospital, a tax platform, two academies and more. Open one to see what the client needed and
          what we made.
        </p>
      </PageHero>
      <section className="section">
        <div className="wrap grid gap-x-10 gap-y-16 md:grid-cols-12">
          {projects.map((project, index) => (
            <ProjectLink
              key={project.slug}
              project={project}
              as="h2"
              className={index % 4 === 0 || index % 4 === 3 ? "md:col-span-7" : "md:col-span-5"}
            />
          ))}
        </div>
      </section>
      <EstimateCta />
    </>
  )
}
