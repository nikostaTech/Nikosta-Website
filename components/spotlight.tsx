"use client"

import type React from "react"
import { cn } from "@/lib/utils"

/** A card that lifts on hover, with a soft light that follows the mouse. */
export function Spotlight({
  children,
  className,
  light,
}: {
  children: React.ReactNode
  className?: string
  /** Colour of the light, with transparency. */
  light?: string
}) {
  return (
    <div
      className={cn(
        "group relative h-full overflow-hidden rounded-2xl transition-[transform,box-shadow,border-color] duration-300 motion-safe:hover:-translate-y-1.5",
        className,
      )}
      style={light ? ({ "--spot": light } as React.CSSProperties) : undefined}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--spot-x", `${e.clientX - box.left}px`)
        e.currentTarget.style.setProperty("--spot-y", `${e.clientY - box.top}px`)
      }}
    >
      <div
        aria-hidden
        className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </div>
  )
}
