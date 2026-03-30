"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";

// ── Lazy Framer Motion imports ──────────────────────────────────────────────
const getMotion = () => import("framer-motion");

interface Readout {
  label:    Record<Locale, string>;
  raw:      number;        // numeric target
  decimals: number;        // decimal places to display
  prefix?:  string;        // e.g. "±"
  unit:     string;
  sep?:     "dot" | "comma"; // thousands separator style
}

const READOUTS: Readout[] = [
  {
    label:    { pt: "ALT ORBITAL", en: "ORBITAL ALT" },
    raw:      327000,
    decimals: 0,
    unit:     "km",
  },
  {
    label:    { pt: "TEMP CÂMARA", en: "TEMP CHAMBER" },
    raw:      1873,
    decimals: 0,
    unit:     "K",
  },
  {
    label:    { pt: "TOLERÂNCIA", en: "TOLERANCE" },
    raw:      0.50,
    decimals: 2,
    prefix:   "±",
    unit:     "μm",
  },
  {
    label:    { pt: "DISPONIB.", en: "UPTIME" },
    raw:      99.97,
    decimals: 2,
    unit:     "%",
  },
];

// ── Format helper ────────────────────────────────────────────────────────────
function formatValue(value: number, decimals: number, locale: Locale): string {
  // pt uses comma as decimal separator, dot as thousands
  return value.toLocaleString(locale === "pt" ? "pt-BR" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// ── Animated counter hook ────────────────────────────────────────────────────
function useAnimatedValue(
  target:   number,
  duration: number,
  active:   boolean
): number {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;

    function step(ts: number) {
      if (startRef.current === null) startRef.current = ts;
      const elapsed  = ts - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out-quart
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(eased * target);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    }

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, target, duration]);

  return value;
}

// ── Single readout cell ──────────────────────────────────────────────────────
interface ReadoutCellProps {
  readout:  Readout;
  locale:   Locale;
  active:   boolean;
  isLast:   boolean;
  delay:    number;
}

function ReadoutCell({ readout, locale, active, isLast, delay }: ReadoutCellProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return;
    const id = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(id);
  }, [active, delay]);

  const animated = useAnimatedValue(readout.raw, 1800, visible);
  const [MotionDiv, setMotionDiv] = useState<typeof import("framer-motion").motion.div | null>(null);

  useEffect(() => {
    getMotion().then((m) => setMotionDiv(() => m.motion.div));
  }, []);

  const displayValue = formatValue(animated, readout.decimals, locale);
  const label        = readout.label[locale];

  const inner = (
    <div
      className={cn(
        "flex flex-col justify-center gap-1 px-6 py-4",
        "transition-opacity duration-500",
        !isLast && "border-r border-hull",
        visible ? "opacity-100" : "opacity-0"
      )}
    >
      <span className="module-label uppercase">{label}</span>

      <span className="readout-value font-numeric tabular-nums text-cyan leading-none"
        style={{ fontSize: "1.6rem" }}
      >
        {readout.prefix ?? ""}
        {displayValue}
        <span className="text-secondary font-mono ml-1"
          style={{ fontSize: "0.72rem", letterSpacing: "0.08em" }}
        >
          {readout.unit}
        </span>
      </span>
    </div>
  );

  if (!MotionDiv) return inner;

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 8 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn(
        "flex flex-col justify-center gap-1 px-6 py-4",
        !isLast && "border-r border-hull"
      )}
    >
      <span className="module-label uppercase">{label}</span>

      <span
        className="readout-value font-numeric tabular-nums text-cyan leading-none"
        style={{ fontSize: "1.6rem" }}
      >
        {readout.prefix ?? ""}
        {displayValue}
        <span
          className="text-secondary font-mono ml-1"
          style={{ fontSize: "0.72rem", letterSpacing: "0.08em" }}
        >
          {readout.unit}
        </span>
      </span>
    </MotionDiv>
  );
}

// ── Status dot ───────────────────────────────────────────────────────────────
function StatusDot() {
  return (
    <span className="relative flex h-2 w-2 shrink-0">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-60" />
      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan" />
    </span>
  );
}

// ── TelemetryStrip ────────────────────────────────────────────────────────────
interface TelemetryStripProps {
  locale: Locale;
  className?: string;
}

export function TelemetryStrip({ locale, className }: TelemetryStripProps) {
  const ref     = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

  const sysLabel = locale === "pt"
    ? "TELEMETRIA AO VIVO"
    : "LIVE TELEMETRY";

  return (
    <div
      ref={ref}
      className={cn(
        "w-full border-t border-hull bg-graphite",
        className
      )}
      role="region"
      aria-label={sysLabel}
    >
      {/* Top micro-bar */}
      <div className="flex items-center gap-3 px-6 border-b border-hull"
        style={{ height: "28px" }}
      >
        <StatusDot />
        <span className="sys-tag">{sysLabel}</span>
        <span
          className="font-mono text-secondary ml-auto"
          style={{ fontSize: "9px", letterSpacing: "0.1em" }}
        >
          NOVAFORGE // SYS_ACTIVE
        </span>
      </div>

      {/* Readouts grid */}
      <div className="grid grid-cols-2 md:grid-cols-4">
        {READOUTS.map((readout, i) => (
          <ReadoutCell
            key={i}
            readout={readout}
            locale={locale}
            active={inView}
            isLast={i === READOUTS.length - 1}
            delay={i * 120}
          />
        ))}
      </div>

      {/* Bottom rule with node id */}
      <div
        className="flex items-center gap-4 px-6 border-t border-hull"
        style={{ height: "24px" }}
      >
        <span
          className="font-mono text-secondary"
          style={{ fontSize: "9px", letterSpacing: "0.1em" }}
        >
          SECTOR-7G · NODE-003 · STATION ANVIL-1
        </span>
        <span
          className="font-mono text-hull ml-auto"
          style={{ fontSize: "9px" }}
        >
          CLEARANCE: CONTRACTOR
        </span>
      </div>
    </div>
  );
}
