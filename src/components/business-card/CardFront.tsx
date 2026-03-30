"use client";

import type { Locale } from "@/types";
import type { CardData } from "./types";
import { cn } from "@/lib/utils";

interface Props {
  card: CardData;
  locale: Locale;
}

export function CardFront({ card }: Props) {
  return (
    <div
      className={cn(
        "relative w-full h-full bg-void border border-hull overflow-hidden",
        "print:shadow-none"
      )}
    >
      {/* grid lines decorativas */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-[30%] w-px h-full bg-hull opacity-40" />
        <div className="absolute top-[55%] left-0 w-full h-px bg-hull opacity-40" />
      </div>

      {/* corner marks */}
      <CornerMark pos="tl" />
      <CornerMark pos="tr" />
      <CornerMark pos="bl" />
      <CornerMark pos="br" />

      {/* ciano accent bar */}
      <div className="absolute top-0 left-0 w-1 h-full bg-cyan" />

      {/* conteúdo principal */}
      <div className="relative z-10 flex flex-col h-full px-6 py-4 pl-8">

        {/* sys tag topo */}
        <div className="flex items-center justify-between mb-auto">
          <span className="sys-tag text-[9px]">NOVAFORGE // ID</span>
          <span className="font-numeric text-[9px] text-secondary tracking-widest">
            NF-{new Date().getFullYear()}
          </span>
        </div>

        {/* nome + cargo */}
        <div className="flex flex-col gap-0.5">
          <h1 className="font-display text-2xl font-bold text-primary leading-tight tracking-wide uppercase">
            {card.name}
          </h1>
          <p className="font-mono text-[11px] text-cyan tracking-widest uppercase">
            {card.title}
          </p>
          <p className="font-mono text-[10px] text-secondary tracking-wider uppercase mt-0.5">
            {card.department}
          </p>
        </div>

        {/* linha divisória */}
        <div className="w-full h-px bg-hull my-3" />

        {/* specs readout */}
        <div className="flex gap-4 mb-3">
          {card.specs.map((s) => (
            <div key={s.label} className="flex flex-col gap-0.5">
              <span className="module-label text-[8px]">{s.label}</span>
              <span className="font-numeric text-[13px] text-cyan leading-none">
                {s.value}
                <span className="font-mono text-[8px] text-secondary ml-0.5">{s.unit}</span>
              </span>
            </div>
          ))}
        </div>

        {/* contato */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[9px] text-secondary">{card.email}</span>
            <span className="font-mono text-[9px] text-secondary">{card.phone}</span>
            <span className="font-mono text-[9px] text-cyan">{card.website}</span>
          </div>
          <div className="flex flex-col items-end gap-0.5">
            <span className="module-label text-[7px]">TAGLINE</span>
            <span className="font-mono text-[8px] text-secondary italic max-w-[120px] text-right leading-tight">
              {card.tagline}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

function CornerMark({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const base = "absolute w-2.5 h-2.5 border-cyan";
  const map: Record<string, string> = {
    tl: "top-1.5 left-1.5 border-t border-l",
    tr: "top-1.5 right-1.5 border-t border-r",
    bl: "bottom-1.5 left-1.5 border-b border-l",
    br: "bottom-1.5 right-1.5 border-b border-r",
  };
  return <div className={cn(base, map[pos])} />;
}
