import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PremiumBackButton } from "@/components/premium-back-button"

export const metadata: Metadata = {
  title: "Web, App & Software Development Services",
  description:
    "Custom websites, iOS and Android apps, business software, cloud and data analytics services from Nikosta, for clients worldwide. Get a free project estimate.",
}

export default function ServicesPage() {
  const services = [
    {
      id: "web-development",
      links: [
        { href: "/services/web-development", label: "Web development services" },
      ],
      title: "Web Development",
      description: "Build powerful, scalable websites and web applications that drive business growth.",
      features: [
        "Custom website development",
        "E-commerce solutions",
        "Progressive Web Apps (PWA)",
        "CMS integration & customization",
        "Responsive & mobile-first design",
        "API development & integration",
      ],
      image: "/images/soft.webp",
    },
    {
      id: "app-development",
      links: [
        { href: "/services/mobile-app-development", label: "Mobile app development services" },
      ],
      title: "App Development",
      description: "Create intuitive mobile applications that engage users and deliver exceptional experiences.",
      features: [
        "iOS & Android app development",
        "Cross-platform solutions",
        "Native app development",
        "App UI/UX design",
        "App maintenance & support",
        "App store optimization",
      ],
      image: "/images/cloud.webp",
    },
    {
      id: "software-development",
      links: [
        { href: "/services/custom-software-development", label: "Custom software development services" },
      ],
      title: "Custom Software Solutions",
      description: "Tailored software solutions designed to solve your unique business challenges.",
      features: [
        "Enterprise software development",
        "SaaS application development",
        "Legacy system modernization",
        "DevOps & CI/CD implementation",
        "Microservices architecture",
        "Cloud-native applications",
      ],
      image: "/images/dataanalytics.webp",
    },
    {
      id: "digital-solutions",
      links: [
        { href: "/services/cloud-solutions", label: "Cloud services" },
        { href: "/services/data-analytics", label: "Data analytics services" },
      ],
      title: "Digital Solutions",
      description: "Comprehensive digital services to elevate your online presence and business operations.",
      features: [
        "Cloud migration & management",
        "Data analytics & insights",
        "Cybersecurity solutions",
        "Digital transformation consulting",
        "Performance optimization",
        "24/7 technical support",
      ],
      image: "/images/cyber.webp",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium Back Button */}
      <PremiumBackButton href="/" />

      {/* Hero Section - Added extra padding at the top for header space */}
      <section className="w-full mt-16 pt-24 pb-12 sm:pt-28 md:pt-32 md:pb-24 lg:py-32 bg-gradient-to-b from-black via-primary-900 to-secondary-800 text-gray-300">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Web & App Development Services</h1>
              <p className="max-w-[700px] text-gray-400 md:text-xl/relaxed">
                Professional web development and app development solutions that transform your ideas into powerful
                digital products. We build websites and applications that drive results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`w-full py-12 md:py-24 lg:py-32 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
        >
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className={`flex items-center justify-center ${index % 2 !== 0 ? "lg:order-last" : ""}`}>
                {/* Modified image container to fix responsive issues */}
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-xl overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full"
                    style={{ objectPosition: "center" }}
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-2 rounded-lg bg-gray-100 px-3 py-1">
                    <div className="h-5 w-5">
                      {/* Static SVG icons based on service type */}
                      {service.id === "web-development" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="16 18 22 12 16 6"></polyline>
                          <polyline points="8 6 2 12 8 18"></polyline>
                        </svg>
                      )}
                      {service.id === "app-development" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>
                        </svg>
                      )}
                      {service.id === "software-development" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
                          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
                        </svg>
                      )}
                      {service.id === "digital-solutions" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        </svg>
                      )}
                    </div>
                    <span className="text-sm font-medium">Solution</span>
                  </div>
                  <h2 className="text-3xl font-bold tracking-tighter">{service.title}</h2>
                  <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed">{service.description}</p>
                </div>
                <ul className="grid gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-black" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                  {service.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center font-medium text-blue-600 hover:text-blue-700"
                    >
                      {link.label}
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process Section - Fixed to ensure equal height boxes */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-black text-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter">Our Delivery Process</h2>
              <p className="max-w-[900px] text-gray-400 md:text-xl/relaxed">
                We follow a structured approach to ensure every project is delivered successfully.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-stretch gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "1",
                title: "Discovery",
                description:
                  "We start by understanding your business, goals, and technical requirements to create a tailored strategy.",
              },
              {
                step: "2",
                title: "Planning",
                description: "We develop a detailed project plan with timelines, deliverables, and key milestones.",
              },
              {
                step: "3",
                title: "Development",
                description:
                  "Our team works diligently to build your solution, with regular updates and feedback sessions.",
              },
              {
                step: "4",
                title: "Deployment & Support",
                description:
                  "We ensure a smooth deployment and provide ongoing support to help you achieve your goals.",
              },
            ].map((process, index) => (
              <div
                key={index}
                className="flex flex-col items-center h-full rounded-lg border border-gray-800 bg-gray-900 p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-bold text-black mb-4">
                  {process.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{process.title}</h3>
                <p className="text-center text-sm text-gray-400 mt-auto">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter">Technologies We Use</h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed">
                We leverage the latest technologies to deliver cutting-edge solutions.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 py-12 md:grid-cols-3 lg:grid-cols-6">
            {[
              "AWS",
              "Azure",
              "Google Cloud",
              "React",
              "Node.js",
              "Python",
              "Kubernetes",
              "Docker",
              "Terraform",
              "MongoDB",
              "PostgreSQL",
              "TensorFlow",
            ].map((tech, index) => (
              <div key={index} className="flex flex-col items-center justify-center rounded-lg border p-4 shadow-sm">
                <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                  <span className="text-xs font-bold">{tech.charAt(0)}</span>
                </div>
                <span className="text-sm font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-black text-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Get Started?</h2>
              <p className="mx-auto max-w-[700px] text-gray-400 md:text-xl/relaxed">
                Contact us today to discuss your project and see how we can help you achieve your technology goals.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/contact">
                <Button className="inline-flex h-10 items-center justify-center rounded-md bg-white px-8 text-sm font-medium text-black shadow transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
