import type { Metadata } from "next"
import { EnquiryForm } from "@/components/enquiry-form"
import { OfficeHours } from "@/components/office-hours"
import { PageHero } from "@/components/page-parts"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Us for a Free Project Estimate",
  description:
    "Tell Nikosta about your website, app or software project and get a free estimate. Based in Greater Noida, India, and working with clients worldwide.",
}

const next = [
  "We read your message and reply by email with any questions.",
  "You get a free estimate with the scope, timeline and cost.",
  "If you are happy with it, we agree a plan and start.",
]

export default function ContactPage() {
  return (
    <>
      <PageHero title="Get a free estimate">
        <p className="lede">Tell us what you want to build, in English or Hindi. A rough idea is fine.</p>
      </PageHero>

      <section id="estimate" className="py-14 md:py-20">
        <div className="wrap grid gap-16 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
          <EnquiryForm />
          <div className="space-y-10">
            <div>
              <h2 className="h-item">What happens next</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-6 text-slate marker:font-semibold marker:text-dye">
                {next.map((step) => (
                  <li key={step} className="pl-1">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="h-item">Prefer to talk?</h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href={`tel:${site.phone}`} className="link">
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.contactEmail}`} className="link">
                    {site.contactEmail}
                  </a>
                </li>
              </ul>
              <p className="mt-5 text-slate">
                <OfficeHours /> On Saturdays we are open 10 am to 2 pm in India.
              </p>
            </div>
            <div>
              <h2 className="h-item">Our office</h2>
              <p className="mt-3 text-slate">Delta 2, Greater Noida, Uttar Pradesh, India</p>
              <a
                href="https://www.openstreetmap.org/?mlat=28.4963&mlon=77.5030#map=13/28.4963/77.5030"
                target="_blank"
                rel="noopener noreferrer"
                className="link mt-3 inline-block"
              >
                Open in maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
