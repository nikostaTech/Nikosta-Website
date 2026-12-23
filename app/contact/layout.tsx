import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us for a Free Project Estimate",
  description:
    "Tell Nikosta about your website, app or software project and get a free estimate. Based in Greater Noida, India, and working with clients worldwide.",
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
