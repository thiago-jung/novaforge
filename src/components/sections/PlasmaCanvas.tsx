"use client";

import dynamic from "next/dynamic";
import { WireframeFallback } from "./WireframeFallback";

// Inner canvas component loaded only on the client — zero SSR bundle cost
const PlasmaCanvasInner = dynamic(
  () => import("./PlasmaCanvasInner").then((m) => ({ default: m.PlasmaCanvasInner })),
  {
    ssr: false,
    loading: () => <WireframeFallback />,
  }
);

interface PlasmaCanvasProps {
  className?: string;
}

export function PlasmaCanvas({ className }: PlasmaCanvasProps) {
  return (
    <div
      className={className}
      role="img"
      aria-label="Visualização wireframe 3D de toróide — forja orbital em rotação"
    >
      <PlasmaCanvasInner />
    </div>
  );
}
