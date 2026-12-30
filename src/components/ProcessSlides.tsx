"use client";

import { useState } from "react";
import LiquidDrag from "./LiquidDrag";
import { PROCESS } from "../data/site";

// One look per PROCESS step, in the same order.
const LOOKS = [
  { image: "/images/process/listen.svg", background: "#b7dfe7", color: "#0d2630" },
  { image: "/images/process/plan.svg", background: "#f4d0b1", color: "#301c15" },
  { image: "/images/process/build.svg", background: "#c7cfee", color: "#171a2a" },
  { image: "/images/process/measure.svg", background: "#e8decc", color: "#2a231c" },
];

const ITEMS = PROCESS.map((p, i) => ({ title: p.step, alt: p.body, ...LOOKS[i] }));

export default function ProcessSlides() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="process-slides">
        <LiquidDrag
          items={ITEMS}
          autoPlay={4500}
          duration={2.2}
          distortion={2}
          dispersion={1.8}
          shine={1.9}
          fontFamily="Courier New, monospace"
          fontWeight={300}
          onIndexChange={setActive}
          ariaLabel="Every project moves through the same four stages, in order, so nothing gets skipped and nothing gets guessed."
        />
      </div>
      {/* All four lines stay in the page; only the current one shows. */}
      <div className="process-captions">
        {PROCESS.map((p, i) => (
          <p key={p.step} data-active={i === active || undefined}>
            <span>{String(i + 1).padStart(2, "0")}</span> {p.body}
          </p>
        ))}
      </div>
    </>
  );
}
