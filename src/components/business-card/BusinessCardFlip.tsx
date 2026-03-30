"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { Locale } from "@/types";
import type { CardData, CardLabels } from "./types";
import { CardFront } from "./CardFront";
import { CardBack } from "./CardBack";
import { Button } from "@/components/ui";

const MotionDiv = dynamic(
    () => import("framer-motion").then((m) => m.motion.div),
    { ssr: false }
);

interface Props {
    card: CardData;
    labels: CardLabels;
    locale: Locale;
}

export function BusinessCardFlip({ card, labels, locale }: Props) {
    const [flipped, setFlipped] = useState(false);

    return (
        <div className="flex flex-col items-center gap-6 w-full">

            <div
                className="relative w-full max-w-[540px] cursor-pointer select-none"
                style={{ perspective: "1200px", aspectRatio: "85/54" }}
                onClick={() => setFlipped((f) => !f)}
            >
                <MotionDiv
                    className="relative w-full h-full"
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                        <CardFront card={card} locale={locale} />
                    </div>

                    <div
                        className="absolute inset-0"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    >
                        <CardBack card={card} labels={labels} locale={locale} />
                    </div>
                </MotionDiv>
            </div>

            <Button
                variant="ghost"
                onClick={() => setFlipped((f) => !f)}
                className="text-xs tracking-widest uppercase"
            >
                {flipped ? labels.flipBack : labels.flip}
            </Button>

        </div>
    );
}