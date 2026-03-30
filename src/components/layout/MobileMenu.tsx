"use client"

import { useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import type { Locale } from "@/types"

interface MobileMenuProps {
  locale: Locale
  links: Array<{ href: string; label: string }>
  isOpen: boolean
  onClose: () => void
  otherLocale: Locale
  otherLocalePath: string
}

const drawerVariants = {
  closed: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 0.35, ease: [0.4, 0.0, 1.0, 1.0] as number[] },
  },
  open: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.4, ease: [0.0, 0.0, 0.2, 1.0] as number[] },
  },
}

const itemVariants = {
  closed: { opacity: 0, x: -16 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.15 + i * 0.06,
      duration: 0.3,
      ease: [0.0, 0.0, 0.2, 1.0],
    },
  }),
}

export function MobileMenu({
  locale,
  links,
  isOpen,
  onClose,
  otherLocale,
  otherLocalePath,
}: MobileMenuProps) {
  const pathname = usePathname()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[35] bg-void/80 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            className="fixed top-0 right-0 bottom-0 w-[min(320px,90vw)] z-[40] bg-graphite border-l border-hull lg:hidden flex flex-col"
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-hull">
              <div className="flex items-center gap-2">
                <span className="status-dot" data-status="online" />
                <span className="sys-tag">MENU // {locale.toUpperCase()}</span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center border border-hull hover:border-cyan hover:text-cyan transition-colors duration-150"
                aria-label="Fechar menu"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 flex flex-col px-6 py-8 gap-1">
              {links.map((link, i) => {
                const href = `/${locale}${link.href}`
                const isActive = pathname === href || pathname.startsWith(`${href}/`)
                return (
                  <motion.div key={link.href} custom={i} variants={itemVariants} initial="closed" animate="open">
                    <Link
                      href={href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 border-l-2 font-mono text-sm tracking-wider uppercase transition-colors duration-150",
                        isActive
                          ? "border-cyan text-cyan bg-cyan/5"
                          : "border-transparent text-secondary hover:text-primary hover:border-hull"
                      )}
                    >
                      <span className="font-numeric text-[10px] text-muted-nf tabular-nums w-4">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </Link>
                  </motion.div>
                )
              })}
            </nav>

            <div className="px-6 pb-8 pt-4 border-t border-hull flex flex-col gap-4">
              <Link
                href={otherLocalePath}
                onClick={onClose}
                className="flex items-center justify-between px-4 py-2 border border-hull hover:border-cyan text-secondary hover:text-cyan font-mono text-xs tracking-wider uppercase transition-colors duration-150"
              >
                <span>Idioma / Language</span>
                <span>{otherLocale.toUpperCase()}</span>
              </Link>
              <Link
                href={`/${locale}${locale === "pt" ? "/contato" : "/contact"}`}
                onClick={onClose}
                className="px-4 py-3 bg-cyan text-void font-mono text-xs tracking-wider hover:bg-cyan-dim transition-colors duration-150 font-semibold uppercase text-center"
              >
                {locale === "pt" ? "Solicitar Orçamento" : "Request Quote"}
              </Link>
              <div className="flex items-center justify-between pt-2">
                <span className="font-numeric text-[9px] text-muted-nf tracking-widest">NF-ORB-2387</span>
                <span className="font-numeric text-[9px] text-muted-nf tracking-widest">v4.7.2</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
