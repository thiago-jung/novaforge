"use client"

import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

/**
 * Toaster — tema NovaForge HUD.
 * Montar em [locale]/layout.tsx abaixo do <body>.
 *
 * @example
 * import { toast } from "sonner"
 * toast.success("FORJA INICIADA", { description: "Lote #NF-2387 em processamento." })
 * toast.error("FALHA CRÍTICA", { description: "Temperatura fora de tolerância." })
 */
const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    position="bottom-right"
    expand={false}
    richColors={false}
    closeButton
    toastOptions={{
      classNames: {
        toast: [
          "!bg-graphite !border !border-hull",
          "!font-mono !text-sm !text-primary",
          "!rounded-none !shadow-none",
        ].join(" "),
        title:       "!font-display !text-base !uppercase !tracking-widest !text-primary",
        description: "!font-mono !text-xs !text-secondary !mt-1",
        closeButton: "!bg-void !border-hull !text-secondary hover:!text-primary",
        icon:        "!text-cyan",
        success:     "!border-l-2 !border-l-[#00FF88]",
        error:       "!border-l-2 !border-l-magma",
        warning:     "!border-l-2 !border-l-magma",
        info:        "!border-l-2 !border-l-cyan",
        loading:     "!border-l-2 !border-l-secondary",
        actionButton: [
          "!bg-transparent !border !border-hull",
          "!text-cyan !font-mono !text-xs !uppercase !tracking-widest",
          "hover:!border-cyan !transition-colors",
        ].join(" "),
        cancelButton: [
          "!bg-transparent !border !border-hull",
          "!text-secondary !font-mono !text-xs !uppercase !tracking-widest",
          "hover:!text-primary !transition-colors",
        ].join(" "),
      },
    }}
    {...props}
  />
)

export { Toaster }
