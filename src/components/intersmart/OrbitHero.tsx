"use client";
/* eslint-disable @next/next/no-img-element */
// The marketing hero's right side: the six channels sit on a wheel that turns
// one step at a time. Whichever channel reaches the top shows its work in the
// middle. Full circle = 360° marketing.
import { useEffect, useState } from "react";
import { I } from "./data";
import s from "./OrbitHero.module.css";

const ico = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const CHANNELS = [
  { name: "Social", ping: "New follower", color: "#ff4f8b", img: "work/smm/arena-animation-thrissur.webp",
    icon: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" /> },
  { name: "Paid ads", ping: "New lead", color: "#3b6cff", img: "work/performance-marketing/beyond-borders-performance-marketing.webp",
    icon: <path d="M3 11v3l12 4V6L3 11zM15 8a4 4 0 0 1 0 8M7 15v4h3v-3" /> },
  { name: "Branding", ping: "Brand remembered", color: "#8b5cf6", img: "work/branding/vadakara-events.webp",
    icon: <path d="M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.5 7.5" /> },
  { name: "Video", ping: "Reel shared", color: "#f59e0b", img: "services/video-production.webp",
    icon: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5.5 3-5.5 3z" /></> },
  { name: "SEO", ping: "Found on Google", color: "#17b978", img: "services/search-engine-optimization.webp",
    icon: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></> },
  { name: "Packaging", ping: "Picked off the shelf", color: "#0ea5a4", img: "work/package-designing/golden-hill.webp",
    icon: <path d="M21 8 12 3 3 8v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8" /> },
];
const N = CHANNELS.length;

export default function OrbitHero() {
  const [step, setStep] = useState(0); // only counts up, so the wheel never spins back
  const at = step % N;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setStep((v) => v + 1), 2600);
    return () => clearTimeout(t);
  }, [step]);

  const now = CHANNELS[at];
  return (
    <div className={s.orbit} style={{ "--c": now.color } as React.CSSProperties}>
      <div className={s.sweep} aria-hidden="true" />
      <div className={s.track} aria-hidden="true" />
      <div className={s.inner} aria-hidden="true" />

      <div className={s.core}>
        {CHANNELS.map((c, i) => (
          <img key={c.name} src={I(c.img)} alt={i === at ? c.name : ""} className={i === at ? s.on : ""} />
        ))}
      </div>

      {CHANNELS.map((c, i) => (
        <button
          key={c.name}
          type="button"
          onClick={() => setStep((v) => v + ((i - (v % N) + N) % N))}
          aria-pressed={i === at}
          className={s.chip}
          style={{ "--a": `${(i - step) * (360 / N)}deg`, "--k": c.color } as React.CSSProperties}
        >
          <span className={s.dot}><svg {...ico}>{c.icon}</svg></span>
          <span className={s.name}>{c.name}</span>
        </button>
      ))}

      <p key={step} className={s.ping}>
        <i />
        {now.ping}
      </p>
    </div>
  );
}
