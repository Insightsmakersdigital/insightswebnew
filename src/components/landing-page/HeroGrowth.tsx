"use client";
// Backdrop for the hero headline: visitors travel up a growth line and arrive as
// enquiries. Dots, bubbles and halo are all SVG (SMIL) animations, so they share
// one clock and each bubble appears the moment its dot reaches the end.
import { useId } from "react";
import { useLanding } from "./landing";
import s from "./HeroGrowth.module.css";

// Both drawings end at y=76; only the width and the line differ.
const WIDE = { w: 1160, h: 200, endX: 1040, line: "M0 182C110 184 170 140 270 146S420 190 540 160S660 92 770 112S900 138 1040 76" };
const NARROW = { w: 360, h: 140, endX: 300, line: "M0 128C40 130 62 100 104 106S160 134 206 112S270 112 300 76" };

// One visitor per message: the dot and the bubble it sets off share a colour.
const ARRIVALS = [
  { text: "New enquiry", color: "#17b978", width: 164 },
  { text: "Phone call", color: "#3b6cff", width: 152 },
  { text: "WhatsApp message", color: "#8b5cf6", width: 208 },
  { text: "Quote request", color: "#ff4f8b", width: 176 },
  { text: "New order", color: "#f59e0b", width: 152 },
];
const GAP = 1.5; // seconds between arrivals
const TRIP = GAP * ARRIVALS.length; // one visitor's climb up the whole line

function Scene({ w, h, endX, line, className }: typeof WIDE & { className: string }) {
  const id = useId();
  const { arrivals } = useLanding();
  const visitors = ARRIVALS.map((v, i) => ({ ...v, text: arrivals[i] }));
  const loop = { dur: `${TRIP}s`, repeatCount: "indefinite" };
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}line`} gradientUnits="userSpaceOnUse" x1="0" x2={endX} y1="0" y2="0">
          <stop offset="0" stopColor="#3b6cff" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.55" />
          <stop offset="0.8" stopColor="#ff4f8b" />
          <stop offset="1" stopColor="#ffcb02" />
        </linearGradient>
        <linearGradient id={`${id}fill`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffcb02" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffcb02" stopOpacity="0" />
        </linearGradient>
        {/* Fades the fill out before the line ends, so it has no hard right edge. */}
        <linearGradient id={`${id}fade`}>
          <stop offset="0.7" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={`${id}mask`}>
          <rect width={endX} height={h} fill={`url(#${id}fade)`} />
        </mask>
      </defs>

      <path className={s.area} d={`${line}V${h}H0Z`} fill={`url(#${id}fill)`} mask={`url(#${id}mask)`} />
      <path className={s.line} d={line} pathLength={1} fill="none" stroke={`url(#${id}line)`} strokeWidth="5" strokeLinecap="round" />

      {/* Negative begin: visitors are already on their way, the first lands at once. */}
      <g className={s.visitors}>
        {visitors.map(({ text, color }, i) => (
          <g key={text} opacity="0">
            <circle r="13" fill={color} opacity="0.18" />
            <circle r="6.5" fill={color} stroke="#fff" strokeWidth="2" />
            <animateMotion path={line} begin={`${i * GAP - TRIP}s`} {...loop} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.98;1" begin={`${i * GAP - TRIP}s`} {...loop} />
          </g>
        ))}
      </g>

      <circle className={s.halo} cx={endX} cy="76" r="9" fill="none" stroke="#ffcb02" strokeWidth="3">
        <animate attributeName="r" values="9;26" dur={`${GAP}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur={`${GAP}s`} repeatCount="indefinite" />
      </circle>
      <circle cx={endX} cy="76" r="9" fill="#ffcb02" stroke="#fff" strokeWidth="3" />

      {visitors.map(({ text, color, width }, i) => {
        // Keep wide bubbles inside the drawing; the tail still points at the dot.
        const x = Math.min(endX - width / 2, w - width - 2);
        const turn = { begin: `${i * GAP}s`, ...loop };
        return (
          <g key={text} className={i ? s.toast : `${s.toast} ${s.first}`} opacity="0">
            <animate attributeName="opacity" values="1;0" keyTimes="0;0.2" calcMode="discrete" {...turn} />
            {/* Bounce, scaled from the tip of the tail. */}
            <g transform={`translate(${endX} 57)`}>
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.6;1.15;0.95;1;1" keyTimes="0;0.04;0.07;0.09;1" {...turn} />
                <g transform={`translate(${-endX} -57)`}>
                  <rect x={x} y="6" width={width} height="44" rx="22" fill="#1d2233" />
                  <path d={`M${endX - 8} 49h16l-8 9z`} fill="#1d2233" />
                  <circle cx={x + 24} cy="28" r="11" fill={color} />
                  <path d={`m${x + 19} 28 3.5 3.5 6.5-7`} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x={x + 43} y="33" fill="#fff" fontSize="15">{text}</text>
                </g>
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export default function HeroGrowth() {
  return (
    <>
      <div className="hidden lg:block"><Scene {...WIDE} className={s.wide} /></div>
      <div className="lg:hidden"><Scene {...NARROW} className={s.narrow} /></div>
    </>
  );
}
