"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const inputVariants = cva(
  [
    "w-full font-mono text-sm text-primary",
    "bg-void border transition-colors duration-150",
    "placeholder:text-muted-nf",
    "focus:outline-none focus:ring-0",
    "disabled:opacity-40 disabled:cursor-not-allowed",
    "read-only:opacity-60 read-only:cursor-default",
    "autofill:bg-void",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "border-hull",
          "hover:border-secondary focus:border-cyan focus:shadow-[0_0_0_1px_var(--cyan)]",
        ].join(" "),
        error: [
          "border-magma",
          "focus:border-magma focus:shadow-[0_0_0_1px_var(--magma)]",
        ].join(" "),
        ghost: [
          "bg-transparent border-transparent border-b border-b-hull rounded-none",
          "focus:border-b-cyan",
        ].join(" "),
      },
      size: {
        sm: "h-8  px-2.5 text-xs",
        md: "h-10 px-3.5 text-sm",
        lg: "h-12 px-4   text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  label?: string
  hint?: string
  error?: string
  leftAddon?: React.ReactNode
  rightAddon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, label, hint, error, leftAddon, rightAddon, id, ...props }, ref) => {
    const inputId = id ?? React.useId()
    const hasError = Boolean(error)
    const resolvedVariant = hasError ? "error" : (variant ?? "default")

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="module-label">
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftAddon && (
            <span className="absolute left-3 flex items-center text-secondary pointer-events-none">
              {leftAddon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
            className={cn(
              inputVariants({ variant: resolvedVariant, size }),
              leftAddon  && "pl-9",
              rightAddon && "pr-9",
              className
            )}
            {...props}
          />

          {rightAddon && (
            <span className="absolute right-3 flex items-center text-secondary pointer-events-none">
              {rightAddon}
            </span>
          )}
        </div>

        {error && (
          <p id={`${inputId}-error`} className="font-mono text-xs text-magma" role="alert">
            {error}
          </p>
        )}
        {!error && hint && (
          <p id={`${inputId}-hint`} className="font-mono text-xs text-muted-nf">
            {hint}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = "Input"

export { Input }
