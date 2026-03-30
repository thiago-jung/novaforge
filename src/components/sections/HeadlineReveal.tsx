"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";

// ── Lazy Framer Motion ────────────────────────────────────────────────────────
const getMotion = () => import("framer-motion");

type MotionSpan = typeof import("framer-motion").motion.span;
type ReducedMotionHook = typeof import("framer-motion").useReducedMotion;

// ── Types ─────────────────────────────────────────────────────────────────────
interface HeadlineRevealProps {
  lines:      string[];
  locale:     Locale;
  className?: string;
  /** Tailwind size class — defaults to "text-5xl lg:text-7xl" */
  sizeClass?: string;
  /** Delay before stagger begins, ms — defaults to 0 */
  startDelay?: number;
}

// ── Line clip wrapper ─────────────────────────────────────────────────────────
interface RevealLineProps {
  text:         string;
  index:        number;
  active:       boolean;
  reduced:      boolean;
  MotionSpan:   MotionSpan | null;
  startDelay:   number;
}

function RevealLine({
  text,
  index,
  active,
  reduced,
  MotionSpan,
  startDelay,
}: RevealLineProps) {
  const delay   = startDelay + index * 80;
  const visible = active && !reduced;

  // Clip container — overflow-hidden is the mask
  const clipStyle: React.CSSProperties = {
    overflow: "hidden",
    display:  "block",
  };

  if (!MotionSpan || reduced) {
    // Static render — used during SSR, hydration, and reduced-motion
    return (
      <span style={clipStyle} aria-hidden={false}>
        <span
          className={cn(
            "block transition-transform duration-500",
            reduced || !active ? "translate-y-0" : "translate-y-full"
          )}
        >
          {text}
        </span>
      </span>
    );
  }

  return (
    <span style={clipStyle} aria-hidden={false}>
      <MotionSpan
        className="block"
        initial={{ y: "100%" }}
        animate={visible ? { y: "0%" } : { y: "100%" }}
        transition={{
          duration: 0.62,
          delay:    delay / 1000,
          ease:     [0.16, 1, 0.3, 1], // expo-out
        }}
      >
        {text}
      </MotionSpan>
    </span>
  );
}

// ── HeadlineReveal ─────────────────────────────────────────────────────────────
export function HeadlineReveal({
  lines,
  locale,
  className,
  sizeClass   = "text-5xl lg:text-7xl",
  startDelay  = 0,
}: HeadlineRevealProps) {
  const ref    = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  const [MotionSpan,   setMotionSpan]   = useState<MotionSpan | null>(null);
  const [reduced,      setReduced]      = useState(false);

  useEffect(() => {
    getMotion().then((m) => {
      setMotionSpan(() => m.motion.span as MotionSpan);
      // useReducedMotion is a hook — call it here after client mount
      // We read it imperatively from matchMedia to avoid hook-in-callback issues
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReduced(mq.matches);
      const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    });
  }, []);

  // Full text for screen readers — hidden visually, single readable string
  const fullText = lines.join(" ");

  return (
    <h1
      ref={ref}
      className={cn(
        "font-display leading-tight font-semibold tracking-tight",
        "text-primary",
        sizeClass,
        className
      )}
      lang={locale}
    >
      {/* Screen-reader accessible text */}
      <span className="sr-only">{fullText}</span>

      {/* Visual reveal lines — aria-hidden to avoid double reading */}
      <span aria-hidden="true" className="flex flex-col">
        {lines.map((line, i) => (
          <RevealLine
            key={i}
            text={line}
            index={i}
            active={inView}
            reduced={reduced}
            MotionSpan={MotionSpan}
            startDelay={startDelay}
          />
        ))}
      </span>
    </h1>
  );
}
