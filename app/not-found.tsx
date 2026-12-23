import Link from "next/link"
import { PageHero } from "@/components/page-parts"

export default function NotFound() {
  return (
    <PageHero title="This page does not exist">
      <p className="lede">The address may have changed. Our services and projects are still easy to reach.</p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Link href="/services" className="btn">
          See our services
        </Link>
        <Link href="/portfolio" className="btn-quiet text-white">
          See our work
        </Link>
      </div>
    </PageHero>
  )
}
