export const needs = [
  { value: "web-development", label: "Website" },
  { value: "online-store", label: "Online store" },
  { value: "mobile-app-development", label: "Mobile app" },
  { value: "custom-software-development", label: "Business software" },
  { value: "cloud-solutions", label: "Cloud or DevOps" },
  { value: "data-analytics", label: "Data and dashboards" },
  { value: "not-sure", label: "Not sure yet" },
] as const

export interface Enquiry {
  name: string
  email: string
  phone: string
  company: string
  need: string
  message: string
  /** Hidden from people, so only bots fill it in. */
  website: string
}

const limits: Record<keyof Enquiry, number> = {
  name: 120,
  email: 200,
  phone: 40,
  company: 160,
  need: 60,
  message: 5000,
  website: 500,
}

/** Returns the cleaned enquiry, or null when it is not valid. The input comes from the browser, so nothing is trusted. */
export function parseEnquiry(input: unknown): Enquiry | null {
  if (typeof input !== "object" || input === null) return null
  const enquiry = {} as Enquiry
  for (const key of Object.keys(limits) as (keyof Enquiry)[]) {
    const value = (input as Record<string, unknown>)[key]
    if (typeof value !== "string") return null
    const trimmed = value.trim()
    if (trimmed.length > limits[key]) return null
    enquiry[key] = key === "message" ? trimmed : trimmed.replace(/[\r\n]+/g, " ")
  }
  if (!enquiry.name || !enquiry.message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(enquiry.email)) return null
  return enquiry
}
