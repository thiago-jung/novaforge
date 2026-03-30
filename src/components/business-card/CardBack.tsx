"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/types";
import type { CardData, CardLabels } from "./types";
import { cn } from "@/lib/utils";

const QRCodeSVG = dynamic(
  () => import("qrcode.react").then((m) => m.QRCodeSVG),
  { ssr: false }
);

interface Props {
  card: CardData;
  labels: CardLabels;
  locale: Locale;
}

export function CardBack({ card, labels }: Props) {
  return (
    <div
      className={cn(
        "relative w-full h-full bg-graphite border border-hull overflow-hidden"
      )}
    >
      {/* grid decorativo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-[38%] w-px h-full bg-hull opacity-50" />
        <div className="absolute top-[45%] left-0 w-full h-px bg-hull opacity-50" />
      </div>

      {/* corner marks */}
      <CornerMark pos="tl" />
      <CornerMark pos="tr" />
      <CornerMark pos="bl" />
      <CornerMark pos="br" />

      {/* magma accent bar direita */}
      <div className="absolute top-0 right-0 w-1 h-full bg-magma" />

      <div className="relative z-10 flex h-full px-5 py-4 pr-6 gap-5 items-center">

        {/* QR block */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="bg-void border border-hull p-2">
            <QRCodeSVG
              value={card.qrUrl}
              size={90}
              bgColor="transparent"
              fgColor="#00E5FF"
              level="M"
            />
          </div>
          <span className="module-label text-[8px] text-center">{labels.scan}</span>
        </div>

        {/* divider */}
        <div className="w-px h-full bg-hull shrink-0" />

        {/* dados lado direito */}
        <div className="flex flex-col gap-3 flex-1 min-w-0">

          {/* logo / wordmark */}
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-xl font-bold text-primary leading-none tracking-widest uppercase">
              NOVA<span className="text-cyan">FORGE</span>
            </span>
            <span className="font-mono text-[8px] text-secondary tracking-[0.2em] uppercase">
              Indústrias Extraplanetárias
            </span>
          </div>

          <div className="w-full h-px bg-hull" />

          {/* readouts */}
          <div className="flex flex-col gap-1.5">
            <Row label={labels.contact} value={card.email} accent="cyan" />
            <Row label="TEL" value={card.phone} />
            <Row label="WEB" value={card.website} accent="cyan" />
          </div>

          <div className="w-full h-px bg-hull" />

          {/* sys tag bottom */}
          <div className="flex items-center justify-between">
            <span className="sys-tag text-[7px]">BELT // OPS</span>
            <span className="font-numeric text-[8px] text-magma tracking-widest">
              ◈ ORBITAL
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "cyan";
}) {
  return (
    <div className="flex flex-col gap-0">
      <span className="module-label text-[7px]">{label}</span>
      <span
        className={cn(
          "font-mono text-[9px] leading-tight truncate",
          accent === "cyan" ? "text-cyan" : "text-secondary"
        )}
      >
        {value}
      </span>
    </div>
  );
}

function CornerMark({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const base = "absolute w-2.5 h-2.5 border-hull";
  const map: Record<string, string> = {
    tl: "top-1.5 left-1.5 border-t border-l",
    tr: "top-1.5 right-1.5 border-t border-r",
    bl: "bottom-1.5 left-1.5 border-b border-l",
    br: "bottom-1.5 right-1.5 border-b border-r",
  };
  return <div className={cn(base, map[pos])} />;
}
