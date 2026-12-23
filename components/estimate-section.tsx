"use client"

import type React from "react"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { ArrowRight, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react"
import { sendEmail } from "@/app/actions/send-email"
import { needs } from "@/lib/enquiry"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const contactEmail = "admin@nikosta.in"
const empty = { name: "", email: "", phone: "", company: "", need: "", message: "", website: "" }

const contacts = [
  { icon: Mail, title: "Email", lines: [contactEmail], href: `mailto:${contactEmail}` },
  { icon: Phone, title: "Phone", lines: [site.phoneDisplay], href: `tel:${site.phone}` },
  { icon: MapPin, title: "Our Office", lines: ["Delta 2, Greater Noida, Uttar Pradesh, India"] },
  {
    icon: Clock,
    title: "Business Hours (India)",
    lines: ["Mon - Fri, 9:00 AM - 6:00 PM", "Saturday, 10:00 AM - 2:00 PM"],
  },
]

type FieldProps = {
  name: keyof typeof empty
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  required?: boolean
  multiline?: boolean
} & Pick<React.InputHTMLAttributes<HTMLInputElement>, "type" | "autoComplete" | "maxLength">

/** The label sits inside the field and moves up when someone starts typing. */
function Field({ label, required, multiline, ...props }: FieldProps) {
  const id = `estimate-${props.name}`
  const box = cn(
    "peer block w-full rounded-xl border border-gray-300 bg-gray-50/70 px-4 pb-2.5 pt-7 text-base text-gray-900 placeholder-transparent transition-[border-color,box-shadow,background-color] duration-200",
    "hover:border-gray-400 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/15",
  )
  return (
    <div className="relative">
      {multiline ? (
        <textarea id={id} rows={5} required={required} placeholder={label} className={cn(box, "resize-y")} {...props} />
      ) : (
        <input id={id} required={required} placeholder={label} className={box} {...props} />
      )}
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-4 top-2 origin-left text-xs font-medium text-gray-600 transition-all duration-200",
          "peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-base peer-placeholder-shown:font-normal",
          "peer-focus:top-2 peer-focus:text-xs peer-focus:font-medium peer-focus:text-primary-600",
        )}
      >
        {label}
        {!required && " (optional)"}
      </label>
    </div>
  )
}

export function EstimateSection() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle")
  const result = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus()
  }, [status])

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    // Allow international formats such as +1 (555) 010-0000
    setForm((prev) => ({ ...prev, [name]: name === "phone" ? value.replace(/[^0-9+() -]/g, "") : value }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus("sending")
    let success = false
    try {
      success = (await sendEmail(form)).success
    } catch (error) {
      console.error(error)
    }
    if (success) {
      const { gtag } = window as { gtag?: (...args: unknown[]) => void }
      gtag?.("event", "generate_lead", { need: form.need || "unspecified" })
      setForm(empty)
    }
    setStatus(success ? "sent" : "failed")
  }

  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(
    [form.message, "", form.need, form.name, form.phone, form.company].join("\n"),
  )}`

  return (
    <section id="estimate" className="w-full bg-white pb-16 md:pb-24">
      <div className="container px-4 md:px-6">
        <div className="relative mx-auto -mt-16 grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-secondary-900/20 ring-1 ring-gray-200 md:-mt-28 lg:grid-cols-[1.65fr_1fr]">
          <div className="p-6 sm:p-10 lg:p-12">
            {status === "sent" ? (
              <div
                ref={result}
                tabIndex={-1}
                role="status"
                className="flex min-h-[28rem] scroll-mt-28 flex-col items-center justify-center text-center outline-none"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 shadow-lg shadow-primary-500/30">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path pathLength={1} className="draw-check" d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <h2 className="mt-7 text-3xl font-bold tracking-tighter">Thank you, we have your message</h2>
                <p className="mt-3 max-w-sm text-gray-600">We will reply to the email address you gave us.</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 rounded-lg border border-gray-300 px-6 py-3 font-medium transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Get a Free Estimate</h2>
                <p className="mt-2 text-gray-600">Tell us what you want to build. A rough idea is fine.</p>

                <form onSubmit={onSubmit} className="mt-8 space-y-6">
                  <fieldset>
                    <legend className="text-sm font-medium text-gray-900">What do you need?</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {needs.map((need) => (
                        <label
                          key={need}
                          className={cn(
                            "cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-200",
                            "has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary-500/30",
                            form.need === need
                              ? "border-primary-600 bg-primary-600 text-white"
                              : "border-gray-300 text-gray-700 hover:border-primary-500 hover:text-primary-600",
                          )}
                        >
                          <input type="radio" name="need" value={need} checked={form.need === need} onChange={onChange} className="sr-only" />
                          {need}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="name" label="Your name" required autoComplete="name" maxLength={120} value={form.name} onChange={onChange} />
                    <Field name="email" label="Email" type="email" required autoComplete="email" maxLength={200} value={form.email} onChange={onChange} />
                    <Field name="phone" label="Phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={onChange} />
                    <Field name="company" label="Company" autoComplete="organization" maxLength={160} value={form.company} onChange={onChange} />
                  </div>
                  <Field name="message" label="Tell us about your project" required multiline maxLength={5000} value={form.message} onChange={onChange} />

                  {/* Hidden from people, so only bots fill it in. */}
                  <div hidden>
                    <input name="website" aria-label="Leave this empty" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
                  </div>

                  {status === "failed" && (
                    <div ref={result} tabIndex={-1} role="alert" className="scroll-mt-28 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 outline-none">
                      Your message was not sent. Try again, or{" "}
                      <a href={mailto} className="font-semibold underline">
                        send it from your own email
                      </a>
                      . Your text is already filled in.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-primary-600 to-secondary-500 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-primary-500/25 transition-all duration-300 hover:from-primary-700 hover:to-secondary-600 hover:shadow-xl hover:shadow-secondary-500/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/40 disabled:opacity-80 sm:w-auto"
                  >
                    {status === "sending" ? (
                      <>
                        Sending...
                        <Loader2 aria-hidden className="ml-2 h-5 w-5 animate-spin" />
                      </>
                    ) : (
                      <>
                        Get My Free Estimate
                        <ArrowRight aria-hidden className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-black via-primary-900 to-secondary-800 p-6 text-white sm:p-10 lg:p-12">
            <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-500/30 blur-3xl motion-safe:animate-float-slow" />
            <div aria-hidden className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-secondary-500/40 blur-3xl motion-safe:animate-float" />
            <div className="relative">
              <h2 className="text-2xl font-bold">Contact Information</h2>
              <p className="mt-2 text-gray-300">Prefer to talk first? Call or email us directly.</p>
              <ul className="mt-9 space-y-7">
                {contacts.map(({ icon: Icon, title, lines, href }) => (
                  <li key={title} className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                      <Icon aria-hidden className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-medium">{title}</h3>
                      {lines.map((line) =>
                        href ? (
                          <a key={line} href={href} className="text-gray-300 underline-offset-4 hover:text-white hover:underline">
                            {line}
                          </a>
                        ) : (
                          <p key={line} className="text-gray-300">
                            {line}
                          </p>
                        ),
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
