"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const buttonVariants = cva(
  [
    "relative inline-flex items-center justify-center gap-2",
    "font-mono text-sm tracking-widest uppercase",
    "border transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan",
    "disabled:pointer-events-none disabled:opacity-40",
    "select-none cursor-pointer",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-cyan text-void border-cyan",
          "hover:bg-cyan-dim hover:border-cyan-dim",
          "active:scale-[0.98]",
          "after:absolute after:inset-0 after:bg-void/10 after:opacity-0 hover:after:opacity-100",
        ].join(" "),
        ghost: [
          "bg-transparent text-cyan border-transparent",
          "hover:border-hull hover:bg-graphite",
          "active:bg-void",
        ].join(" "),
        outline: [
          "bg-transparent text-primary border-hull",
          "hover:border-cyan hover:text-cyan",
          "active:scale-[0.98]",
        ].join(" "),
        danger: [
          "bg-transparent text-magma border-magma",
          "hover:bg-magma hover:text-void",
          "active:scale-[0.98]",
        ].join(" "),
        muted: [
          "bg-graphite text-secondary border-hull",
          "hover:text-primary hover:border-hull",
          "active:scale-[0.98]",
        ].join(" "),
      },
      size: {
        sm:   "h-7 px-3 text-xs gap-1.5",
        md:   "h-9 px-5 text-sm",
        lg:   "h-11 px-8 text-base",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Spinner = () => (
  <svg
    className="animate-spin h-3.5 w-3.5 text-current"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
  </svg>
)

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, leftIcon, rightIcon, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled ?? loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? <Spinner /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  )
)

Button.displayName = "Button"

export { Button }
