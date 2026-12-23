import Image from "next/image"
import Link from "next/link"
import { HeroPicker } from "@/components/hero-picker"
import { OfficeHours } from "@/components/office-hours"
import { EstimateCta, Faqs, ProjectLink } from "@/components/page-parts"
import { industries } from "@/lib/industries"
import { process } from "@/lib/process"
import { projects } from "@/lib/projects"
import { services } from "@/lib/services"
import { testimonials } from "@/lib/testimonials"

const serviceSummaries: Record<string, string> = {
  "web-development": "Business websites, online stores and web applications that work as well on a phone as on a desktop.",
  "mobile-app-development": "iPhone and Android apps, from the first sketch to the store release and the updates after it.",
  "custom-software-development": "Internal tools and SaaS products for when spreadsheets and off-the-shelf software no longer fit.",
  "cloud-solutions": "Moves to AWS, Azure or Google Cloud, and releases that no longer depend on manual steps.",
  "data-analytics": "Dashboards, reports and forecasts built from the data your business already has.",
}

const featured = ["chilli-restaurant", "maa-ahilya-bai-hospital", "taxall", "tradeneeti"].map(
  (slug) => projects.find((project) => project.slug === slug)!,
)

function Quote({ item, large }: { item: (typeof testimonials)[number]; large?: boolean }) {
  return (
    <figure>
      <blockquote className={large ? "h-section" : "text-2xl font-medium leading-snug"}>“{item.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        {item.image && (
          <Image
            src={item.image}
            alt=""
            width={64}
            height={64}
            sizes="160px"
            className="h-16 w-16 rounded-full object-cover object-top"
          />
        )}
        <span>
          <strong className="block font-semibold">{item.name}</strong>
          {item.role}
        </span>
      </figcaption>
    </figure>
  )
}

export default function Home() {
  return (
    <>
      <section className="on-dye overflow-hidden bg-dye pb-16 pt-10 text-white md:pb-24 lg:pt-16">
        <div className="wrap grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="lg:pt-6">
            <h1 className="h-display">We build websites and apps your customers enjoy using</h1>
            <p className="lede mt-7 text-dye-soft">
              Nikosta is a web and app development company. We work from India with businesses all over the world.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact#estimate" className="btn">
                Get a free estimate
              </Link>
              <Link href="/portfolio" className="btn-quiet">
                See our work
              </Link>
            </div>
          </div>
          <HeroPicker />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="h-section">What we can build for you</h2>
            <p className="mt-5 max-w-[24rem] text-slate">
              Not sure which one you need? Describe the problem and we will suggest the simplest way to solve it.
            </p>
          </div>
          <ul className="border-t border-ink/20">
            {services.map((service) => (
              <li key={service.slug} className="border-b border-ink/20">
                <Link
                  href={`/services/${service.slug}`}
                  className="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-[1fr_1.15fr] md:items-baseline"
                >
                  <h3 className="text-[1.65rem] font-semibold leading-tight text-dye">
                    <span className="group-hover:bar">{service.name}</span>
                  </h3>
                  <p className="text-slate">{serviceSummaries[service.slug]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="h-section">Recent work</h2>
            <Link href="/portfolio" className="link">
              See all projects
            </Link>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-12">
            {featured.map((project, index) => (
              <ProjectLink
                key={project.slug}
                project={project}
                className={index % 3 === 0 ? "md:col-span-7" : "md:col-span-5"}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h-section max-w-[44rem]">How a project runs</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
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

      <section className="section bg-marigold">
        <div className="wrap">
          <h2 className="sr-only">What clients say</h2>
          <div className="grid gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-20">
            <Quote item={testimonials[0]} large />
            <div className="space-y-14">
              {testimonials.slice(1).map((item) => (
                <Quote key={item.name} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h-section">Working with us from another country</h2>
            <p className="mt-6 text-slate">
              Everything happens online: a plan with milestones before we start, then regular updates and feedback
              sessions while we build, so you see working software early.
            </p>
            <p className="mt-4 text-slate">
              <OfficeHours /> Email reaches us at any time.
            </p>
          </div>
          <div>
            <h2 className="h-section" id="industries">
              Industries we build for
            </h2>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link href={`/industries/${industry.slug}`} className="link">
                    {industry.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="h-section">Before you ask</h2>
          <Faqs items={services[0].faqs} />
        </div>
      </section>

      <EstimateCta />
    </>
  )
}
