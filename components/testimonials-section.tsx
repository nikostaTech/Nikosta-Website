"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { Quote, Star } from "lucide-react"
import { AnimatedGradientText } from "@/components/animated-gradient-text"
import { Spotlight } from "@/components/spotlight"
import { Badge } from "@/components/ui/badge"
import { testimonials, type Testimonial } from "@/lib/testimonials"
import { cn } from "@/lib/utils"

// The same accents as the service cards further up the page.
const accents = [
  { gradient: "from-primary-500 to-secondary-500", light: "rgba(255,255,255,0.18)" },
  { gradient: "from-blue-500 to-indigo-600", light: "rgba(59,130,246,0.12)" },
  { gradient: "from-cyan-500 to-blue-600", light: "rgba(6,182,212,0.13)" },
  { gradient: "from-purple-500 to-indigo-600", light: "rgba(168,85,247,0.12)" },
  { gradient: "from-red-500 to-pink-600", light: "rgba(236,72,153,0.11)" },
]

function Person({ item, gradient, featured }: { item: Testimonial; gradient: string; featured: boolean }) {
  return (
    <figcaption className="flex items-center gap-4">
      <span
        className={cn(
          "flex shrink-0 rounded-full p-[3px]",
          featured ? "h-16 w-16 bg-white/40" : cn("h-14 w-14 bg-gradient-to-br", gradient),
        )}
      >
        <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white text-lg font-bold text-primary-600">
          {item.image ? (
            <Image src={item.image} alt="" fill sizes="160px" className="object-cover object-top" />
          ) : (
            item.name.charAt(0)
          )}
        </span>
      </span>
      <span>
        <strong className={cn("block", featured ? "text-lg text-white" : "text-gray-900")}>{item.name}</strong>
        <span className={cn("block text-sm", featured ? "text-white/85" : "text-gray-600")}>{item.company}</span>
      </span>
    </figcaption>
  )
}

function Stars({ className }: { className: string }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map((star) => (
        <Star key={star} aria-hidden className={cn("h-4 w-4", className)} />
      ))}
    </span>
  )
}

export function TestimonialsSection() {
  const still = useReducedMotion()

  return (
    <section className="w-full overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <Badge variant="premium" className="px-3 py-1 text-sm">
            Testimonials
          </Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What Our <AnimatedGradientText text="Clients Say" />
          </h2>
        </div>

        {/* Phones swipe sideways through the cards; larger screens show them all. */}
        <motion.ul
          initial={still ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, amount: 0.15 }}
          tabIndex={0}
          aria-label="Client testimonials"
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-10 pt-4 sm:mx-auto sm:grid sm:max-w-6xl sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3"
        >
          {testimonials.map((item, index) => {
            const featured = index === 0
            const { gradient, light } = accents[index % accents.length]
            return (
              <motion.li
                key={item.name}
                className={cn("w-[86%] shrink-0 snap-start sm:w-auto", featured && "sm:col-span-2")}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  shown: { opacity: 1, y: 0, transition: { duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <Spotlight
                  light={light}
                  className={
                    featured
                      ? "bg-gradient-to-br from-primary-600 to-secondary-600 text-white shadow-xl shadow-secondary-500/25 hover:shadow-2xl hover:shadow-secondary-500/35"
                      : "border border-gray-200 bg-white shadow-sm hover:border-primary-500/20 hover:shadow-xl hover:shadow-primary-500/10"
                  }
                >
                  {featured && (
                    <Quote
                      aria-hidden
                      className="absolute -right-6 -top-8 h-48 w-48 fill-white/10 text-transparent md:h-64 md:w-64"
                    />
                  )}
                  <figure className={cn("relative flex h-full flex-col", featured ? "p-7 md:p-10" : "p-6 md:p-7")}>
                    <Stars className={featured ? "fill-white text-white" : "fill-amber-400 text-amber-400"} />
                    <blockquote
                      className={cn(
                        "mt-5 flex-1 text-pretty",
                        featured
                          ? "text-lg font-medium leading-relaxed md:text-2xl md:leading-snug"
                          : "leading-relaxed text-gray-700",
                      )}
                    >
                      “{item.quote}”
                    </blockquote>
                    <div className={cn("mt-7 border-t pt-5", featured ? "border-white/25" : "border-gray-100")}>
                      <Person item={item} gradient={gradient} featured={featured} />
                    </div>
                  </figure>
                </Spotlight>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
