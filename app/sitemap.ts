import type { MetadataRoute } from "next"
import { industries } from "@/lib/industries"
import { projects } from "@/lib/projects"
import { services } from "@/lib/services"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/portfolio",
    ...projects
      .filter((project) => project.status === "completed" && !project.unlisted)
      .map((project) => `/portfolio/${project.slug}`),
    ...industries.map((industry) => `/industries/${industry.slug}`),
    "/about",
    "/contact",
  ]

  return paths.map((path) => ({ url: `${site.url}${path}` }))
}
