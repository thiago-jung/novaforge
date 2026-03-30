"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { MobileMenu } from "./MobileMenu"
import { cn } from "@/lib/utils"
import type { Locale } from "@/types"

interface NavbarProps {
  locale: Locale
}

const NAV_LINKS_PT = [
  { href: "/capacidades", label: "Capacidades" },
  { href: "/materiais", label: "Materiais" },
  { href: "/processo", label: "Processo" },
  { href: "/certificacoes", label: "Certificações" },
  { href: "/contato", label: "Contato" },
]

const NAV_LINKS_EN = [
  { href: "/capabilities", label: "Capabilities" },
  { href: "/materials", label: "Materials" },
  { href: "/process", label: "Process" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar({ locale }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [localeOpen, setLocaleOpen] = useState(false)
  const pathname = usePathname()
  const localeRef = useRef<HTMLDivElement>(null)

  const links = locale === "pt" ? NAV_LINKS_PT : NAV_LINKS_EN
  const otherLocale: Locale = locale === "pt" ? "en" : "pt"
  const otherLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (localeRef.current && !localeRef.current.contains(e.target as Node)) {
        setLocaleOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-cyan focus:text-void font-mono text-xs"
      >
        Pular para o conteúdo
      </a>

      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-[30] transition-all duration-300",
          scrolled
            ? "bg-graphite/90 backdrop-blur-md border-b border-hull"
            : "bg-transparent border-b border-transparent"
        )}
        initial={{ y: -64 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: [0.0, 0.0, 0.2, 1.0] }}
      >
        <nav className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">

          <Link
            href={`/${locale}`}
            className="flex items-center gap-3 group shrink-0"
            aria-label="NovaForge — Início"
          >
            <div className="relative w-8 h-8 shrink-0">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <polygon points="16,2 30,26 2,26" stroke="var(--cyan)" strokeWidth="1.5" fill="none" />
                <polygon points="16,10 24,24 8,24" fill="var(--cyan)" opacity="0.2" />
                <line x1="16" y1="2" x2="16" y2="26" stroke="var(--cyan)" strokeWidth="0.75" opacity="0.5" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base text-primary tracking-widest group-hover:text-cyan transition-colors duration-150">
                NOVAFORGE
              </span>
              <span className="sys-tag" style={{ fontSize: "9px" }}>
                INDÚSTRIAS EXTRAPLANETÁRIAS
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {links.map((link) => {
              const href = `/${locale}${link.href}`
              const isActive = pathname === href || pathname.startsWith(`${href}/`)
              return (
                <Link
                  key={link.href}
                  href={href}
                  className={cn(
                    "relative px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors duration-150",
                    isActive ? "text-cyan" : "text-secondary hover:text-primary"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 border border-hull bg-graphite"
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              )
            })}
          </div>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2 px-3 py-1.5 border border-hull">
              <span className="status-dot" data-status="online" />
              <span className="font-mono text-[10px] text-secondary tracking-wider">SYS_ACTIVE</span>
            </div>

            <div ref={localeRef} className="relative">
              <button
                onClick={() => setLocaleOpen((v) => !v)}
                className="flex items-center gap-2 px-3 py-1.5 border border-hull hover:border-cyan transition-colors duration-150 font-mono text-xs text-secondary hover:text-cyan"
                aria-expanded={localeOpen}
                aria-haspopup="listbox"
              >
                <span className="uppercase tracking-widest">{locale}</span>
                <motion.svg
                  animate={{ rotate: localeOpen ? 180 : 0 }}
                  transition={{ duration: 0.15 }}
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  aria-hidden
                >
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                </motion.svg>
              </button>

              <AnimatePresence>
                {localeOpen && (
                  <motion.div
                    role="listbox"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-1 w-full bg-graphite border border-hull z-[40]"
                  >
                    <Link
                      href={otherLocalePath}
                      role="option"
                      onClick={() => setLocaleOpen(false)}
                      className="block w-full px-3 py-2 font-mono text-xs text-secondary hover:text-cyan hover:bg-hull/40 uppercase tracking-widest transition-colors duration-100"
                    >
                      {otherLocale}
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href={`/${locale}${locale === "pt" ? "/contato" : "/contact"}`}
              className="px-4 py-1.5 bg-cyan text-void font-mono text-xs tracking-wider hover:bg-cyan-dim transition-colors duration-150 font-semibold uppercase"
            >
              {locale === "pt" ? "Solicitar Orçamento" : "Request Quote"}
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 border border-hull hover:border-cyan transition-colors duration-150"
            aria-label="Abrir menu"
          >
            <span className="w-5 h-px bg-current" />
            <span className="w-5 h-px bg-current" />
            <span className="w-3 h-px bg-current ml-auto" />
          </button>
        </nav>
      </motion.header>

      <MobileMenu
        locale={locale}
        links={links}
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        otherLocale={otherLocale}
        otherLocalePath={otherLocalePath}
      />
    </>
  )
}
