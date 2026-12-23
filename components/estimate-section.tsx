"use client"

import type React from "react"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { sendEmail } from "@/app/actions/send-email"
import { Envelope3D, type EnvelopeState } from "@/components/envelope-3d"
import { useTilt } from "@/hooks/use-tilt"
import { site } from "@/lib/site"

const contactEmail = "admin@nikosta.in"
const empty = { name: "", email: "", phone: "", company: "", message: "", website: "" }

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const hours = [
  ["Monday - Friday", "9:00 AM - 6:00 PM"],
  ["Saturday", "10:00 AM - 2:00 PM"],
  ["Sunday", "Closed"],
]

const field =
  "mt-2 block w-full rounded-lg border border-white/25 bg-white/[0.07] px-4 py-3 text-base text-white placeholder:text-gray-400 transition-[border-color,box-shadow,background-color] hover:border-white/45 focus:border-primary-400 focus:bg-white/[0.11] focus:outline-none focus:shadow-[0_0_0_3px_rgba(0,112,243,0.35),0_0_28px_rgba(0,112,243,0.35)]"

export function EstimateSection() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle")
  const [envelope, setEnvelope] = useState<EnvelopeState>("closed")
  const panel = useTilt<HTMLDivElement>()
  const result = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus({ preventScroll: status === "failed" })
  }, [status])

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    // Allow international formats such as +1 (555) 010-0000
    setForm((prev) => ({ ...prev, [name]: name === "phone" ? value.replace(/[^0-9+() -]/g, "") : value }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus("sending")
    setEnvelope("sealing")
    let success = false
    // Give the envelope time to close, however quickly the message goes.
    await Promise.all([
      wait(1000),
      sendEmail(form)
        .then((reply) => {
          success = reply.success
        })
        .catch((error) => console.error(error)),
    ])
    if (!success) {
      setEnvelope("open")
      setStatus("failed")
      return
    }
    const { gtag } = window as { gtag?: (...args: unknown[]) => void }
    gtag?.("event", "generate_lead")
    setEnvelope("flying")
    await wait(900)
    setForm(empty)
    setStatus("sent")
  }

  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(
    [form.message, "", form.name, form.phone, form.company].join("\n"),
  )}`
  const progress = [form.name, form.email, form.message].filter((value) => value.trim()).length / 3
  const required = <span className="text-red-400"> *</span>

  return (
    <section id="estimate" className="estimate-section relative w-full overflow-hidden py-14 text-white md:py-24">
      <div aria-hidden className="grid-floor" />
      <div className="container relative px-4 md:px-6">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr]">
          <div className={status === "sent" ? "hidden lg:block" : undefined}>
            <Envelope3D state={envelope} progress={progress} name={form.name} message={form.message} />
          </div>

          <div ref={panel} className="panel-stage lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="panel-3d">
              {status === "sent" ? (
                <div ref={result} tabIndex={-1} role="status" className="flex min-h-[26rem] flex-col justify-center outline-none">
                  <h2 className="text-4xl font-bold tracking-tighter">Your message is on its way</h2>
                  <p className="mt-4 text-lg text-gray-300">We will reply to the email address you gave us.</p>
                  <button
                    type="button"
                    className="mt-8 self-start rounded-lg border border-white/30 px-6 py-3 font-semibold hover:bg-white hover:text-black"
                    onClick={() => {
                      setStatus("idle")
                      setEnvelope("closed")
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="panel-lift text-3xl font-bold tracking-tighter md:text-4xl">Get a Free Estimate</h2>
                  <p className="mt-2 text-gray-300">
                    Tell us what you want to build. Fields marked with{required} are required.
                  </p>
                  <form
                    onSubmit={onSubmit}
                    onFocus={() => status !== "sending" && setEnvelope("open")}
                    className="mt-6 space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block text-sm font-medium">
                        Name{required}
                        <input name="name" required maxLength={120} autoComplete="name" placeholder="Your name" value={form.name} onChange={onChange} className={field} />
                      </label>
                      <label className="block text-sm font-medium">
                        Email{required}
                        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="Your email" value={form.email} onChange={onChange} className={field} />
                      </label>
                      <label className="block text-sm font-medium">
                        Phone
                        <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="+1 555 010 0000" value={form.phone} onChange={onChange} className={field} />
                      </label>
                      <label className="block text-sm font-medium">
                        Company
                        <input name="company" maxLength={160} autoComplete="organization" placeholder="Your company" value={form.company} onChange={onChange} className={field} />
                      </label>
                    </div>
                    <label className="block text-sm font-medium">
                      Message{required}
                      <textarea name="message" required maxLength={5000} rows={5} placeholder="Tell us about your project" value={form.message} onChange={onChange} className={field} />
                    </label>
                    {/* Hidden from people, so only bots fill it in. */}
                    <div hidden>
                      <input name="website" aria-label="Leave this empty" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
                    </div>
                    {status === "failed" && (
                      <div ref={result} tabIndex={-1} role="alert" className="rounded-lg border border-red-400/60 bg-red-500/15 p-4 text-sm outline-none">
                        Your message was not sent. Try again, or{" "}
                        <a href={mailto} className="font-semibold underline">
                          send it from your own email
                        </a>
                        . Your text is already filled in.
                      </div>
                    )}
                    <button type="submit" disabled={status === "sending"} className="button-3d">
                      <span>
                        {status === "sending" ? "Sending..." : "Get My Free Estimate"}
                        <Send aria-hidden className="h-5 w-5" />
                      </span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Contact Information</h2>
            <ul className="space-y-4">
              {[
                { icon: Mail, label: contactEmail, href: `mailto:${contactEmail}` },
                { icon: Phone, label: site.phoneDisplay, href: `tel:${site.phone}` },
                { icon: MapPin, label: "Delta 2, Greater Noida, Uttar Pradesh, India" },
              ].map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  {href ? (
                    <a href={href} className="py-1 hover:text-primary-300">
                      {label}
                    </a>
                  ) : (
                    label
                  )}
                </li>
              ))}
            </ul>
            <div className="max-w-md border-t border-white/15 pt-5">
              <h3 className="font-medium">Business Hours (India)</h3>
              <dl className="mt-3 space-y-2 text-sm">
                {hours.map(([day, time]) => (
                  <div key={day} className="flex justify-between">
                    <dt className="text-gray-300">{day}</dt>
                    <dd className="font-medium">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
