import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const cardVariants = cva(
  "relative flex flex-col overflow-hidden",
  {
    variants: {
      variant: {
        /** Painel base — graphite com borda hull */
        panel: "bg-graphite border border-hull",

        /** Painel elevado — borda ciano tênue, hover ilumina */
        elevated: [
          "bg-graphite border border-hull",
          "hover:border-cyan/40 transition-colors duration-300",
        ].join(" "),

        /** Readout puro — void, sem background */
        readout: "bg-void border border-grid",

        /** Alerta / status crítico */
        alert: "bg-magma/5 border border-magma/60",

        /** Superfície translúcida sobre void */
        ghost: "bg-transparent border border-hull",

        /** Destaque operacional — borda ciano full */
        active: "bg-graphite border border-cyan",
      },
      padding: {
        none: "",
        sm:   "p-3",
        md:   "p-5",
        lg:   "p-8",
      },
    },
    defaultVariants: {
      variant: "panel",
      padding: "md",
    },
  }
)

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  /** Etiqueta de módulo exibida no canto superior esquerdo (HUD label) */
  moduleLabel?: string
  /** Barra de status lateral esquerda */
  statusBar?: "online" | "standby" | "critical" | "offline"
}

const STATUS_BAR_COLOR: Record<NonNullable<CardProps["statusBar"]>, string> = {
  online:   "bg-[#00FF88]",
  standby:  "bg-secondary",
  critical: "bg-magma animate-pulse",
  offline:  "bg-hull",
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, moduleLabel, statusBar, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding }), className)}
      {...props}
    >
      {statusBar && (
        <span
          className={cn(
            "absolute left-0 top-0 bottom-0 w-[2px]",
            STATUS_BAR_COLOR[statusBar]
          )}
          aria-hidden="true"
        />
      )}

      {moduleLabel && (
        <p className="module-label mb-3 pb-2 border-b border-grid">
          {moduleLabel}
        </p>
      )}

      {children}
    </div>
  )
)

Card.displayName = "Card"

/* ── Sub-componentes ──────────────────────────────────── */

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1.5 pb-4 border-b border-grid", className)} {...props} />
  )
)
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("font-display text-xl text-primary leading-tight tracking-wide uppercase", className)} {...props} />
  )
)
CardTitle.displayName = "CardTitle"

const CardBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex-1 pt-4", className)} {...props} />
  )
)
CardBody.displayName = "CardBody"

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("pt-4 mt-auto border-t border-grid", className)} {...props} />
  )
)
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardTitle, CardBody, CardFooter }
