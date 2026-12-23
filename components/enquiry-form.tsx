"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { sendEmail } from "@/app/actions/send-email"
import { needs } from "@/lib/enquiry"
import { projectName, projects } from "@/lib/projects"
import { site } from "@/lib/site"

const field =
  "mt-2 block w-full rounded-md border-2 border-ink/25 bg-white px-4 pb-2.5 pt-3 text-lg font-normal text-ink placeholder:text-slate/70 hover:border-ink/50 focus:border-dye focus:outline-none focus:ring-2 focus:ring-dye/30"

export function EnquiryForm() {
  const [need, setNeed] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle")
  const [mailto, setMailto] = useState("")
  const result = useRef<HTMLDivElement>(null)

  // Links around the site pass on what the visitor was looking at.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const wanted = params.get("need")
    if (needs.some((item) => item.value === wanted)) setNeed(wanted!)
    const like = projects.find((project) => project.slug === params.get("like"))
    if (like) setMessage(`I would like something similar to ${projectName(like)}. `)
  }, [])

  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus()
  }, [status])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const get = (name: string) => String(form.get(name) ?? "")
    const enquiry = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      company: get("company"),
      website: get("website"),
      need,
      message,
    }
    setStatus("sending")
    let success = false
    try {
      success = (await sendEmail(enquiry)).success
    } catch (error) {
      console.error(error)
    }
    if (success) {
      const { gtag } = window as { gtag?: (...args: unknown[]) => void }
      gtag?.("event", "generate_lead", { need: need || "unspecified" })
    } else {
      setMailto(
        `mailto:${site.contactEmail}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(
          `${message}\n\n${enquiry.name}\n${enquiry.phone}\n${enquiry.company}`,
        )}`,
      )
    }
    setStatus(success ? "sent" : "failed")
  }

  if (status === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className="self-start border-l-8 border-marigold pl-7 outline-none">
        <h2 className="h-section">Your message is on its way</h2>
        <p className="mt-4 text-xl text-slate">We will reply to the email address you gave us.</p>
      </div>
    )
  }

  const optional = <span className="font-normal text-slate"> (optional)</span>

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <fieldset>
        <legend className="font-semibold">What do you need?{optional}</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {needs.map((item) => (
            <label
              key={item.value}
              className="cursor-pointer rounded-md border-2 border-ink/25 px-4 pb-1.5 pt-2 font-medium transition-colors hover:border-dye has-[:checked]:border-dye has-[:checked]:bg-dye has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-dye has-[:focus-visible]:ring-offset-2"
            >
              <input
                type="radio"
                name="need"
                value={item.value}
                checked={need === item.value}
                onChange={() => setNeed(item.value)}
                className="sr-only"
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block font-semibold">
        Tell us about the project
        <textarea
          name="message"
          required
          maxLength={5000}
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What your business does, what you want to build, and when you need it"
          className={field}
        />
      </label>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block font-semibold">
          Name
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block font-semibold">
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
        <label className="block font-semibold">
          Phone{optional}
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} />
        </label>
        <label className="block font-semibold">
          Company{optional}
          <input name="company" maxLength={160} autoComplete="organization" className={field} />
        </label>
      </div>

      <div aria-hidden className="hidden">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "failed" && (
        <div ref={result} tabIndex={-1} role="alert" className="border-l-8 border-red-600 pl-5 outline-none">
          <p className="font-semibold">Your message was not sent.</p>
          <p className="text-slate">
            Try again, or{" "}
            <a href={mailto} className="link">
              send it from your own email
            </a>
            . Your text is already filled in.
          </p>
        </div>
      )}

      <button type="submit" disabled={status === "sending"} className="btn w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Get my free estimate"}
      </button>
    </form>
  )
}
