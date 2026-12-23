import Image from "next/image"
import Link from "next/link"
import { Github, Linkedin, Twitter, Instagram } from "lucide-react"
import { services } from "@/lib/services"
import { site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-gray-800 bg-black text-white py-16 relative z-10">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center">
              <Image src="/Logoico.png" alt="Nikosta" width={120} height={40} className="h-10 w-auto" />
            </Link>
            <p className="text-sm text-gray-400">
              Web, app and software development for businesses worldwide.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/nikostaTech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://x.com/Nikosta_tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a
                href="https://www.linkedin.com/company/nikosta"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="https://www.instagram.com/nikosta__"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold">Company</h3>
            <Link
              href="/about"
              className="text-sm text-left text-gray-400 hover:text-primary-500 transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/portfolio"
              className="text-sm text-left text-gray-400 hover:text-primary-500 transition-colors"
            >
              Case Studies
            </Link>
            <Link
              href="/services"
              className="text-sm text-left text-gray-400 hover:text-primary-500 transition-colors"
            >
              All Services
            </Link>
            <Link
              href="/contact"
              className="text-sm text-left text-gray-400 hover:text-primary-500 transition-colors"
            >
              Contact
            </Link>
          </div>
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold">Services</h3>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="text-sm text-left text-gray-400 hover:text-primary-500 transition-colors"
              >
                {service.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <p className="text-sm text-gray-400">Delta 2</p>
            <p className="text-sm text-gray-400">Greater Noida, UP</p>
            <a
              href="mailto:info@nikosta.in"
              className="text-sm text-left text-gray-400 hover:text-primary-500 transition-colors"
            >
              info@nikosta.in
            </a>
            <a
              href={`tel:${site.phone}`}
              className="text-sm text-left text-gray-400 hover:text-primary-500 transition-colors"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8">
          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Nikosta. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
