"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Services", href: "/services" },
  { name: "Our work", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const linkClass = (href: string) => cn("text-white", pathname.startsWith(href) ? "bar" : "hover:text-marigold")

  return (
    <header className="on-dye sticky top-0 z-50 bg-dye text-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" aria-label="Nikosta home">
          <Image src="/Logoico.png" alt="Nikosta" width={119} height={34} priority className="h-[2.1rem] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 font-medium md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={linkClass(item.href)}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/contact#estimate" className="btn min-h-[2.75rem] px-5 text-base">
            Get a free estimate
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link href="/contact#estimate" className="btn min-h-[2.75rem] px-4 text-base">
            Free estimate
          </Link>
          <button
            type="button"
            className="min-h-[2.75rem] px-2 pt-0.5 font-semibold"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full bg-dye pb-8 pt-2 shadow-xl md:hidden"
      >
        <ul className="wrap">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-2xl font-semibold"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                <span className={linkClass(item.href)}>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
