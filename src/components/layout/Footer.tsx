import Link from "next/link"
import type { Locale } from "@/types"

interface FooterProps {
  locale: Locale
}

const LINKS_PT = [
  {
    section: "Sistema",
    items: [
      { label: "Capacidades", href: "/capacidades" },
      { label: "Materiais", href: "/materiais" },
      { label: "Processo", href: "/processo" },
    ],
  },
  {
    section: "Operações",
    items: [
      { label: "Certificações", href: "/certificacoes" },
      { label: "Contato", href: "/contato" },
      { label: "Política de Privacidade", href: "/privacidade" },
    ],
  },
]

const LINKS_EN = [
  {
    section: "System",
    items: [
      { label: "Capabilities", href: "/capabilities" },
      { label: "Materials", href: "/materials" },
      { label: "Process", href: "/process" },
    ],
  },
  {
    section: "Operations",
    items: [
      { label: "Certifications", href: "/certifications" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
]

const READOUTS = [
  { label: "ORBITAL ALT", value: "327.000", unit: "km" },
  { label: "TEMP CHAMBER", value: "1.873", unit: "K" },
  { label: "TOLERANCE", value: "±0,50", unit: "μm" },
  { label: "UPTIME", value: "99.97", unit: "%" },
]

export function Footer({ locale }: FooterProps) {
  const links = locale === "pt" ? LINKS_PT : LINKS_EN
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-hull bg-graphite">

      <div className="border-b border-hull">
        <div className="max-w-[1440px] mx-auto px-6 py-3">
          <div className="flex items-center gap-0 overflow-x-auto">
            {READOUTS.map((r) => (
              <div
                key={r.label}
                className="flex items-center gap-6 pr-8 mr-8 border-r border-grid last:border-r-0 last:mr-0 last:pr-0 shrink-0"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="module-label">{r.label}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="readout-value font-numeric text-sm text-cyan">{r.value}</span>
                    <span className="font-mono text-[10px] text-muted-nf">{r.unit}</span>
                  </div>
                </div>
              </div>
            ))}
            <div className="ml-auto flex items-center gap-2 shrink-0">
              <span className="status-dot" data-status="online" />
              <span className="sys-tag">SYS_ACTIVE</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 py-12">
        <div className="grid grid-cols-12 gap-8">

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 shrink-0">
                <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                  <polygon points="16,2 30,26 2,26" stroke="var(--cyan)" strokeWidth="1.5" fill="none" />
                  <polygon points="16,10 24,24 8,24" fill="var(--cyan)" opacity="0.2" />
                  <line x1="16" y1="2" x2="16" y2="26" stroke="var(--cyan)" strokeWidth="0.75" opacity="0.5" />
                </svg>
              </div>
              <div className="flex flex-col leading-none gap-1">
                <span className="font-display font-bold text-lg text-primary tracking-widest">NOVAFORGE</span>
                <span className="sys-tag" style={{ fontSize: "9px" }}>INDÚSTRIAS EXTRAPLANETÁRIAS</span>
              </div>
            </div>

            <p className="font-mono text-xs text-secondary leading-relaxed max-w-xs">
              {locale === "pt"
                ? "Forja orbital e usinagem de precisão para missões críticas. Operando no Cinturão de Asteroides desde 2341."
                : "Orbital forging and precision machining for critical missions. Operating in the Asteroid Belt since 2341."}
            </p>

            <div className="border border-hull p-4 flex flex-col gap-3 bg-void">
              <div className="flex items-center justify-between">
                <span className="module-label">SECTOR</span>
                <span className="font-numeric text-[10px] text-cyan tracking-wider">ASTEROID BELT // SECTOR-7G</span>
              </div>
              <div className="h-px bg-grid" />
              <div className="flex items-center justify-between">
                <span className="module-label">NODE</span>
                <span className="font-numeric text-[10px] text-primary tracking-wider">NODE-003 // STATION ANVIL-1</span>
              </div>
              <div className="h-px bg-grid" />
              <div className="flex items-center justify-between">
                <span className="module-label">CLEARANCE</span>
                <span className="font-numeric text-[10px] text-magma tracking-wider">CONTRACTOR</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-1" />

          <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-8">
            {links.map((group) => (
              <div key={group.section} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="module-label">{group.section}</span>
                  <div className="flex-1 h-px bg-grid" />
                </div>
                <ul className="flex flex-col gap-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={`/${locale}${item.href}`}
                        className="flex items-center gap-2 font-mono text-xs text-secondary hover:text-cyan transition-colors duration-150 group"
                      >
                        <span className="w-2 h-px bg-hull group-hover:bg-cyan transition-colors duration-150 shrink-0" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 border-t border-hull pt-6 flex flex-col gap-3">
              <span className="module-label">
                {locale === "pt" ? "CANAL PRIORITÁRIO" : "PRIORITY CHANNEL"}
              </span>
              <a
                href="mailto:ops@novaforge.space"
                className="font-mono text-xs text-cyan hover:text-cyan-dim transition-colors duration-150 tracking-wider"
              >
                ops@novaforge.space
              </a>
              <a
                href="tel:+551140028922"
                className="font-mono text-[10px] text-secondary hover:text-primary transition-colors duration-150 tracking-wider"
              >
                +55 11 4002-8922
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-hull">
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="font-numeric text-[10px] text-muted-nf tracking-widest">NOVAFORGE // SYS_ACTIVE</span>
            <span className="font-numeric text-[10px] text-muted-nf">BUILD: NF-ORB-2387</span>
          </div>
          <span className="font-mono text-[10px] text-muted-nf">
            {`© ${year} NovaForge Indústrias Extraplanetárias. Todos os direitos reservados.`}
          </span>
        </div>
      </div>
    </footer>
  )
}
