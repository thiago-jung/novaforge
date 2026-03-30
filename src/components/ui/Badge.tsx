import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const badgeVariants = cva(
  [
    "inline-flex items-center gap-1.5",
    "font-numeric text-xs tracking-[0.12em] uppercase",
    "border px-2 py-0.5",
    "leading-none select-none",
  ].join(" "),
  {
    variants: {
      variant: {
        default:  "bg-graphite text-secondary border-hull",
        cyan:     "bg-cyan/10 text-cyan border-cyan/40",
        magma:    "bg-magma/10 text-magma border-magma/40",
        online:   "bg-[#00FF88]/10 text-[#00FF88] border-[#00FF88]/40",
        standby:  "bg-graphite text-secondary border-hull",
        critical: "bg-magma/20 text-magma border-magma animate-pulse",
        offline:  "bg-void text-muted-nf border-hull opacity-60",
        sys:      "bg-void text-cyan border-cyan font-numeric",
      },
      dot: {
        true:  "",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      dot: false,
    },
  }
)

const DOT_COLOR: Record<string, string> = {
  default:  "bg-secondary",
  cyan:     "bg-cyan",
  magma:    "bg-magma",
  online:   "bg-[#00FF88]",
  standby:  "bg-secondary",
  critical: "bg-magma",
  offline:  "bg-muted-nf",
  sys:      "bg-cyan",
}

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, dot, children, ...props }, ref) => {
    const resolvedVariant = variant ?? "default"

    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, dot }), className)}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              "block h-1.5 w-1.5 rounded-full shrink-0",
              DOT_COLOR[resolvedVariant] ?? "bg-secondary"
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    )
  }
)

Badge.displayName = "Badge"

export { Badge }
