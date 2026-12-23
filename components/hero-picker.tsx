"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

const examples = [
  {
    label: "Restaurant",
    slug: "chilli-restaurant",
    name: "Chilli Restaurant",
    built: "the menu, special dishes, a gallery and table reservations",
    image: "/images/chilli.webp",
  },
  {
    label: "Hospital",
    slug: "maa-ahilya-bai-hospital",
    name: "Maa Ahilya Bai Hospital",
    built: "departments, doctor profiles, emergency details and appointment booking",
    image: "/images/hospital.webp",
  },
  {
    label: "Tax platform",
    slug: "taxall",
    name: "Taxall",
    built: "tax calculators, secure login, reports and an AI chatbot",
    image: "/images/taxall23.webp",
  },
  {
    label: "Trading academy",
    slug: "tradeneeti",
    name: "Tradeneeti",
    built: "courses, live market updates, mentorship and demo trading",
    image: "/images/tn1.webp",
  },
  {
    label: "Speaking coach",
    slug: "speaking-warrior",
    name: "Speaking Warrior",
    built: "online courses, live batches and personal coaching",
    image: "/images/speaking.webp",
  },
]

/** The visitor picks a kind of business and sees the site we built for one. */
export function HeroPicker() {
  const [active, setActive] = useState(0)
  // The other screenshots load when the visitor reaches for the picker, so they never slow the page down.
  const [ready, setReady] = useState(false)
  const current = examples[active]

  return (
    <div className="lg:-mr-[max(3rem,calc((100vw-82rem)/2+3rem))]">
      <fieldset onPointerEnter={() => setReady(true)} onFocus={() => setReady(true)}>
        <legend className="mb-3 font-medium text-dye-soft">See a site we built for a</legend>
        <div className="flex flex-wrap gap-2">
          {examples.map((example, index) => (
            <label
              key={example.slug}
              className={cn(
                "cursor-pointer rounded-md border-2 px-3.5 pb-1 pt-1.5 text-base font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-marigold",
                index === active ? "border-white bg-white text-dye" : "border-white/35 hover:border-white",
              )}
            >
              <input
                type="radio"
                name="example"
                className="sr-only"
                checked={index === active}
                onChange={() => {
                  setReady(true)
                  setActive(index)
                }}
              />
              {example.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative mt-6">
        <div aria-hidden className="slab slab-in absolute -bottom-3 -left-3 right-0 top-1/2 lg:-bottom-4 lg:-left-4" />
        <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-dye-deep lg:rounded-r-none">
          {examples.map(
            (example, index) =>
              (index === 0 || ready) && (
                <Image
                  key={example.slug}
                  src={example.image}
                  alt={index === active ? `${example.name} website home page` : ""}
                  aria-hidden={index !== active}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className={cn(
                    "object-cover object-left-top transition-opacity duration-300",
                    index === active ? "opacity-100" : "opacity-0",
                  )}
                />
              ),
          )}
        </div>
      </div>

      <p className="mt-8 max-w-[36rem] lg:pr-12" aria-live="polite">
        <Link href={`/portfolio/${current.slug}`} className="link">
          {current.name}
        </Link>
        <span className="text-dye-soft">: we built {current.built}.</span>
      </p>
    </div>
  )
}
