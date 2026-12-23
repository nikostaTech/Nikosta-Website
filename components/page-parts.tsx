import type React from "react"
import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/lib/projects"
import { projectKind, projectName } from "@/lib/projects"
import { cn } from "@/lib/utils"

export function PageHero({
  title,
  children,
  back,
}: {
  title: string
  children?: React.ReactNode
  back?: { href: string; label: string }
}) {
  return (
    <section className="on-dye bg-dye pb-16 pt-10 text-white md:pb-24 md:pt-16">
      <div className="wrap">
        {back && (
          <Link href={back.href} className="link mb-8 inline-block">
            {back.label}
          </Link>
        )}
        <h1 className="h-display max-w-[60rem]">{title}</h1>
        <div className="mt-7 space-y-8 text-dye-soft">{children}</div>
      </div>
    </section>
  )
}

export function EstimateCta({
  title = "Tell us what you want to build",
  href = "/contact#estimate",
}: {
  title?: string
  href?: string
}) {
  return (
    <section className="on-dye section bg-dye text-white">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="h-display">{title}</h2>
          <p className="lede mt-6 text-dye-soft">
            A few sentences is enough. We reply by email with questions, ideas and a free estimate before any work
            starts.
          </p>
        </div>
        <div className="lg:justify-self-end">
          <Link href={href} className="btn w-full sm:w-auto">
            Get a free estimate
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Faqs({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-ink/20">
      {items.map((faq) => (
        <details key={faq.question} className="group border-b border-ink/20">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-xl font-semibold">
            <h3>{faq.question}</h3>
            <span aria-hidden className="text-2xl leading-none text-dye">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className="max-w-[42rem] pb-6 text-slate">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function ProjectLink({
  project,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className,
  as: Heading = "h3",
}: {
  project: Project
  sizes?: string
  className?: string
  as?: "h2" | "h3"
}) {
  return (
    <Link href={`/portfolio/${project.slug}`} className={cn("group block", className)}>
      <div className="overflow-hidden rounded-md border border-ink/10 bg-mist">
        <Image
          src={project.images[0]}
          alt={`${projectName(project)} website home page`}
          width={1600}
          height={900}
          sizes={sizes}
          className="aspect-[16/9] w-full object-cover object-top"
        />
      </div>
      <Heading className="h-item mt-5">
        <span className="group-hover:bar">{projectName(project)}</span>
      </Heading>
      <p className="mt-1 text-slate">
        {projectKind(project)}
        {project.status === "development" && " (in development)"}
      </p>
    </Link>
  )
}
