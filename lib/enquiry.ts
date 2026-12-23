import { z } from "zod"

export const needs = [
  { value: "web-development", label: "Website" },
  { value: "online-store", label: "Online store" },
  { value: "mobile-app-development", label: "Mobile app" },
  { value: "custom-software-development", label: "Business software" },
  { value: "cloud-solutions", label: "Cloud or DevOps" },
  { value: "data-analytics", label: "Data and dashboards" },
  { value: "not-sure", label: "Not sure yet" },
] as const

const line = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((value) => value.replace(/[\r\n]+/g, " "))

export const enquirySchema = z.object({
  name: line(120).pipe(z.string().min(1)),
  email: line(200).pipe(z.string().email()),
  phone: line(40),
  company: line(160),
  need: line(60),
  message: z.string().trim().min(1).max(5000),
  /** Hidden from people, so only bots fill it in. */
  website: z.string().max(500),
})

export type Enquiry = z.input<typeof enquirySchema>
