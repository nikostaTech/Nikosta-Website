import type React from "react"
import { cn } from "@/lib/utils"

export type EnvelopeState = "closed" | "open" | "sealing" | "flying"

/** The visitor's letter: it rises out of the envelope as the form is filled in, and flies off when it is sent. */
export function Envelope3D({
  state,
  progress,
  name,
  message,
}: {
  state: EnvelopeState
  /** How much of the form is filled in, from 0 to 1. */
  progress: number
  name: string
  message: string
}) {
  return (
    <div aria-hidden className="env-scene">
      <div className="env-shadow" data-state={state} />
      <div className="env-flight" data-state={state}>
        <div className="env-float">
          <div className="env" data-state={state}>
            <div className="env-back" />
            <div className="env-letter" style={{ "--rise": state === "open" ? 0.35 + progress * 0.65 : 0 } as React.CSSProperties}>
              <p className="truncate text-sm font-bold text-gray-900">{name ? `From ${name}` : "To Nikosta"}</p>
              {message ? (
                <p className="mt-1.5 line-clamp-4 break-words text-xs leading-relaxed text-gray-700">{message}</p>
              ) : (
                <div className="mt-3 space-y-2">
                  <div className="h-1.5 w-full rounded bg-gray-200" />
                  <div className="h-1.5 w-11/12 rounded bg-gray-200" />
                  <div className="h-1.5 w-2/3 rounded bg-gray-200" />
                </div>
              )}
            </div>
            <div className="env-side" />
            <div className="env-front" />
            <div className="env-flap" />
            <div className={cn("env-seal", state === "open" && "opacity-0")}>N</div>
          </div>
        </div>
      </div>
    </div>
  )
}
