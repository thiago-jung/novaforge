"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const textareaVariants = cva(
  [
    "w-full font-mono text-sm text-primary",
    "bg-void border transition-colors duration-150",
    "placeholder:text-muted-nf",
    "focus:outline-none focus:ring-0",
    "disabled:opacity-40 disabled:cursor-not-allowed",
    "resize-y min-h-[80px]",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "border-hull px-3.5 py-2.5",
          "hover:border-secondary focus:border-cyan focus:shadow-[0_0_0_1px_var(--cyan)]",
        ].join(" "),
        error: [
          "border-magma px-3.5 py-2.5",
          "focus:border-magma focus:shadow-[0_0_0_1px_var(--magma)]",
        ].join(" "),
        ghost: [
          "bg-transparent border-0 border-b border-b-hull px-0 py-2 rounded-none",
          "focus:border-b-cyan",
        ].join(" "),
      },
    },
    defaultVariants: { variant: "default" },
  }
)

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  label?: string
  hint?: string
  error?: string
  /** Mostra contador de caracteres se maxLength fornecido */
  showCount?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant, label, hint, error, showCount, id, maxLength, onChange, ...props }, ref) => {
    const [count, setCount] = React.useState(0)
    const textareaId = id ?? React.useId()
    const hasError = Boolean(error)
    const resolvedVariant = hasError ? "error" : (variant ?? "default")

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setCount(e.target.value.length)
        onChange?.(e)
      },
      [onChange]
    )

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={textareaId} className="module-label">
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          maxLength={maxLength}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined}
          className={cn(textareaVariants({ variant: resolvedVariant }), className)}
          onChange={showCount ? handleChange : onChange}
          {...props}
        />

        <div className="flex items-start justify-between gap-2">
          {error ? (
            <p id={`${textareaId}-error`} className="font-mono text-xs text-magma" role="alert">
              {error}
            </p>
          ) : hint ? (
            <p id={`${textareaId}-hint`} className="font-mono text-xs text-muted-nf">
              {hint}
            </p>
          ) : (
            <span />
          )}

          {showCount && maxLength && (
            <span className={cn(
              "font-numeric text-xs tabular-nums shrink-0",
              count >= maxLength ? "text-magma" : "text-muted-nf"
            )}>
              {count}/{maxLength}
            </span>
          )}
        </div>
      </div>
    )
  }
)

Textarea.displayName = "Textarea"

export { Textarea }
