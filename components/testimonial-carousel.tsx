"use client"

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react"
import { AnimatedGradientText } from "@/components/animated-gradient-text"
import { Badge } from "@/components/ui/badge"
import { useTilt } from "@/hooks/use-tilt"
import { testimonials } from "@/lib/testimonials"
import { cn } from "@/lib/utils"

const count = testimonials.length
const step = 360 / count

export function TestimonialCarousel() {
  // Keeps counting past the last card, so the ring always turns the short way round.
  const [turn, setTurn] = useState(0)
  const [drag, setDrag] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const start = useRef<number | null>(null)
  const moved = useRef(false)
  const stage = useTilt<HTMLDivElement>()
  const current = ((turn % count) + count) % count

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 })
    if (stage.current) observer.observe(stage.current)
    return () => observer.disconnect()
  }, [stage])

  useEffect(() => {
    if (!playing || hovered || dragging || !visible) return
    const timer = setTimeout(() => setTurn((t) => t + 1), 4500)
    return () => clearTimeout(timer)
  }, [playing, hovered, dragging, visible, turn])

  /** Steps from the front card to this one, going the short way round (negative is to the left). */
  const offsetOf = (index: number) => {
    const forward = (index - current + count) % count
    return forward > count / 2 ? forward - count : forward
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    start.current = e.clientX
    moved.current = false
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (start.current === null) return
    const distance = e.clientX - start.current
    if (!moved.current && Math.abs(distance) < 8) return
    if (!moved.current) {
      moved.current = true
      setDragging(true)
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    setDrag(distance * 0.22)
  }
  const endDrag = () => {
    if (start.current === null) return
    start.current = null
    if (!moved.current) return
    const steps = Math.round(-drag / step) || (Math.abs(drag) > 12 ? -Math.sign(drag) : 0)
    setTurn((t) => t + steps)
    setDrag(0)
    setDragging(false)
  }

  const control =
    "flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-primary-400 hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

  return (
    <section
      aria-label="Client testimonials"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden bg-black py-20 text-white"
    >
      <div aria-hidden className="quote-glow" />
      <div aria-hidden className="grid-floor" />

      <div className="container relative px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <Badge variant="glow" className="px-3 py-1 text-sm">
            Testimonials
          </Badge>
          <h2 className="mt-2 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What Our <AnimatedGradientText text="Clients Say" />
          </h2>
        </div>
      </div>

      <div
        ref={stage}
        className={cn("quote-stage relative mt-6", dragging ? "cursor-grabbing" : "cursor-grab")}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="quote-tilt">
          <div
            className="quote-wheel"
            style={{ "--angle": `${-turn * step + drag}deg`, transitionDuration: dragging ? "0s" : undefined } as CSSProperties}
          >
            {testimonials.map((item, index) => {
              const offset = offsetOf(index)
              const front = offset === 0
              return (
                <div
                  key={item.name}
                  className="quote-card"
                  style={{ "--at": `${index * step}deg`, "--face": `${Math.abs(offset) === 1 ? offset * -36 : 0}deg` } as CSSProperties}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                  aria-hidden={!front}
                  onClick={() => !moved.current && !front && setTurn((t) => t + offset)}
                >
                  <figure className={cn("quote-face", front ? "quote-face-front" : "opacity-60")}>
                    <Quote aria-hidden className="h-9 w-9 fill-primary-500 text-primary-500" />
                    <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-gray-100 sm:text-lg sm:leading-relaxed">
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-4 flex items-center gap-4 border-t border-white/15 pt-4">
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-lg font-bold">
                        {item.image ? (
                          <Image src={item.image} alt="" fill sizes="160px" draggable={false} className="object-cover object-top" />
                        ) : (
                          item.name.charAt(0)
                        )}
                      </span>
                      <span className="min-w-0">
                        <strong className="block">{item.name}</strong>
                        <span className="block text-sm text-primary-200">{item.company}</span>
                        <span className="mt-1 flex" aria-label="5 out of 5 stars" role="img">
                          {[0, 1, 2, 3, 4].map((star) => (
                            <Star key={star} aria-hidden className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                  <div aria-hidden className="quote-face quote-face-back">
                    <Quote className="h-24 w-24 fill-white/20 text-transparent" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-center gap-4">
        <button type="button" className={control} onClick={() => setTurn((t) => t - 1)} aria-label="Previous testimonial">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          className={control}
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Stop turning" : "Turn automatically"}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button type="button" className={control} onClick={() => setTurn((t) => t + 1)} aria-label="Next testimonial">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  )
}
