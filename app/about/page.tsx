import type { Metadata } from "next"
import Image from "next/image"
import { OfficeHours } from "@/components/office-hours"
import { EstimateCta, PageHero } from "@/components/page-parts"

export const metadata: Metadata = {
  title: "About Us: Web & App Development Team in India",
  description:
    "Nikosta is a web, app and software development company based in Greater Noida, India, working with clients worldwide. Meet the team and see how we work.",
}

const team = [
  {
    name: "Aman Kumar Karan",
    position: "DevOps Engineer",
    bio: "Keeps releases smooth and systems running well.",
    image: "/images/amaan.webp",
  },
  {
    name: "Vishal Yadav",
    position: "Java Developer",
    bio: "Builds the back end that business applications run on.",
    image: "/images/vishal.webp",
  },
  {
    name: "Sunil Kumar",
    position: "Software Developer",
    bio: "Turns requirements into reliable, efficient software.",
    image: "/images/sunil.webp",
  },
]

const facts = [
  { figure: "5+", label: "clients" },
  { figure: "5+", label: "projects completed" },
  { figure: "2+", label: "countries served" },
]

const values = [
  { title: "Plain answers", text: "We say what something will take, and tell you when a simpler option would do the job." },
  { title: "Work you can see", text: "You get regular updates and feedback sessions while we build, not a surprise at the end." },
  { title: "Care for the details", text: "Pages are built for phones as well as desktops, and checked before they go live." },
]

export default function AboutPage() {
  return (
    <>
      <PageHero title="A small team that builds for businesses everywhere">
        <p className="lede">
          Nikosta started in 2024 in Greater Noida, India. We design and build websites, apps and business software for
          clients in India and abroad.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <dl className="grid gap-8 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt className="text-xl text-slate">{fact.label}</dt>
                <dd className="h-display text-dye">{fact.figure}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap">
          <h2 className="h-section">The people you will work with</h2>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <li key={member.name}>
                <Image
                  src={member.image}
                  alt={member.name}
                  width={430}
                  height={430}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-square w-full rounded-md object-cover object-top"
                />
                <h3 className="h-item mt-5">{member.name}</h3>
                <p className="font-medium text-dye">{member.position}</p>
                <p className="mt-2 text-slate">{member.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 className="h-section">How we like to work</h2>
            <p className="mt-5 text-slate">
              <OfficeHours />
            </p>
          </div>
          <dl className="border-t border-ink/20">
            {values.map((value) => (
              <div key={value.title} className="grid gap-x-10 gap-y-2 border-b border-ink/20 py-7 md:grid-cols-[1fr_1.4fr]">
                <dt className="h-item">{value.title}</dt>
                <dd className="text-slate">{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <EstimateCta />
    </>
  )
}
