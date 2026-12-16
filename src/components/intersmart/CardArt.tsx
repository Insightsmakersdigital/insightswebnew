// Animated SVG illustrations, one per card in `advantages` (data.ts), same order.
import { useId } from "react";
import s from "./CardArt.module.css";

const BLUE = "#3b6cff", PINK = "#ff4f8b", AMBER = "#ffb020", GREEN = "#17b978", VIOLET = "#8b5cf6", INK = "#1d2233";

const wait = (seconds: number) => ({ animationDelay: `${seconds}s` });

const art = (clip: string) => [
  // Brands: a wall of tiles lighting up one after another.
  <>
    {[BLUE, PINK, AMBER, GREEN, VIOLET, BLUE, AMBER, PINK, GREEN].map((c, i) => (
      <rect key={i} className={s.pop} style={wait(((i % 3) + Math.floor(i / 3)) * 0.18)} x={8 + (i % 3) * 17} y={8 + Math.floor(i / 3) * 17} width="14" height="14" rx="4" fill={c} />
    ))}
  </>,
  // Industries: a skyline growing, with a flag on top.
  <>
    <g className={s.rise}><rect x="6" y="30" width="15" height="28" rx="2" fill={BLUE} /><path d="M11 37h5M11 45h5" stroke="#fff" strokeWidth="3" /></g>
    <g className={s.rise} style={wait(0.2)}><rect x="24" y="18" width="16" height="40" rx="2" fill={VIOLET} /><path d="M29 27h6M29 36h6M29 45h6" stroke="#fff" strokeWidth="3" /></g>
    <path className={s.rise} style={wait(0.4)} d="M43 58V34l7 5v-5l8 6v18z" fill={AMBER} />
    <path d="M32 18V5" stroke={INK} strokeWidth="2" />
    <path className={s.wave} d="M33 5h12l-3 4 3 4H33z" fill={PINK} />
    <path d="M3 58h58" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
  </>,
  // Disciplines: three pillars, three dots each, rippling.
  <>
    {[BLUE, PINK, GREEN].map((c, col) =>
      [0, 1, 2].map((row) => (
        <circle key={`${col}-${row}`} className={s.pop} style={wait(col * 0.35 + row * 0.12)} cx={14 + col * 18} cy={14 + row * 14} r="5.5" fill={c} />
      )),
    )}
    <path d="M7 56h14M25 56h14M43 56h14" stroke={INK} strokeWidth="3" strokeLinecap="round" />
  </>,
  // Custom-built: code being typed into a window.
  <>
    <rect x="4" y="8" width="56" height="48" rx="7" fill={INK} />
    <circle cx="12" cy="16" r="2.5" fill={PINK} />
    <circle cx="20" cy="16" r="2.5" fill={AMBER} />
    <circle cx="28" cy="16" r="2.5" fill={GREEN} />
    {([[12, 25, 22, BLUE], [18, 32, 30, PINK], [18, 39, 20, AMBER], [12, 46, 26, GREEN]] as const).map(([x, y, w, c], i) => (
      <rect key={y} className={s.type} style={wait(i * 0.35)} x={x} y={y} width={w} height="4" rx="2" fill={c} />
    ))}
    <rect className={s.blink} x="42" y="44.5" width="3" height="7" fill="#fff" />
  </>,
  // Phones first: a page scrolling inside a phone, with a tap.
  <>
    <rect x="17" y="3" width="30" height="58" rx="7" fill={INK} />
    <clipPath id={clip}><rect x="20" y="9" width="24" height="46" rx="3" /></clipPath>
    <rect x="20" y="9" width="24" height="46" rx="3" fill="#fff" />
    <g clipPath={`url(#${clip})`}>
      <g className={s.scroll}>
        <rect x="23" y="12" width="18" height="14" rx="2" fill={BLUE} />
        <rect x="23" y="29" width="18" height="3" rx="1.5" fill="#c9cede" />
        <rect x="23" y="35" width="8" height="10" rx="2" fill={PINK} />
        <rect x="33" y="35" width="8" height="10" rx="2" fill={AMBER} />
        <rect x="23" y="49" width="18" height="12" rx="2" fill={GREEN} />
        <rect x="23" y="64" width="18" height="3" rx="1.5" fill="#c9cede" />
      </g>
    </g>
    <circle className={s.ripple} cx="45" cy="42" r="8" fill="none" stroke={VIOLET} strokeWidth="2.5" />
    <circle cx="45" cy="42" r="4" fill={VIOLET} />
  </>,
  // Found: a magnifier searching a list of results.
  <>
    <rect x="4" y="9" width="48" height="12" rx="6" fill={AMBER} />
    <rect x="4" y="27" width="48" height="10" rx="5" fill="#cdd5ee" />
    <rect x="4" y="43" width="40" height="10" rx="5" fill="#cdd5ee" />
    <circle cx="11" cy="15" r="3" fill="#fff" />
    <g className={s.seek}>
      <circle cx="40" cy="30" r="13" fill="#3b6cff33" stroke={BLUE} strokeWidth="4" />
      <path d="m50 40 9 10" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </g>
  </>,
  // Enquiries: a chat bubble typing, and a bell ringing.
  <>
    <g className={s.float}>
      <path d="M10 20h32a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H22l-11 9v-9h-1a7 7 0 0 1-7-7V27a7 7 0 0 1 7-7z" fill={GREEN} />
      {[15, 26, 37].map((x, i) => (
        <circle key={x} className={s.hop} style={wait(i * 0.18)} cx={x} cy="34" r="3.5" fill="#fff" />
      ))}
    </g>
    <g className={s.ring}>
      <path d="M49 4a10 10 0 0 0-10 10v7l-3 4h26l-3-4v-7A10 10 0 0 0 49 4z" fill={AMBER} />
      <circle cx="49" cy="28" r="3" fill={AMBER} />
    </g>
    <circle className={s.pop} cx="58" cy="8" r="5" fill={PINK} />
  </>,
  // Support: a shield that keeps getting ticked, with a gear turning beside it.
  <>
    <g className={s.float}>
      <path d="M28 5 8 13v16c0 14 8.500 23 20 28 11.5-5 20-14 20-28V13z" fill={BLUE} />
      <path className={s.draw} pathLength={1} d="m18 30 7.5 7.500L39 23" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g className={s.spin}>
      <circle cx="49" cy="47" r="8" fill="none" stroke={AMBER} strokeWidth="6" />
      <circle cx="49" cy="47" r="12.500" fill="none" stroke={AMBER} strokeWidth="4" strokeDasharray="4.9 4.9" />
    </g>
  </>,
  // 8 Target: an arrow landing in the middle.
  <>
    <circle cx="30" cy="34" r="26" fill={PINK} /><circle cx="30" cy="34" r="18" fill="#fff" /><circle cx="30" cy="34" r="10" fill={PINK} />
    <g className={s.seek}><path d="M31 33 55 9" stroke={INK} strokeWidth="4" strokeLinecap="round" /><path d="m50 5 1 9 9 1-6 6-9-1-1-9z" fill={AMBER} /></g>
  </>,
  // 9 Likes: hearts rising.
  <>
    {([[8, 34, 1.5, PINK, 0], [36, 26, 1, VIOLET, 0.3], [26, 4, 0.8, AMBER, 0.6]] as const).map(([x, y, k, c, d]) => (
      <g key={c} transform={`translate(${x} ${y}) scale(${k})`}>
        <path className={s.pop} style={wait(d)} d="M9 17S0 11 0 5a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12z" fill={c} />
      </g>
    ))}
  </>,
  // 10 Full circle: a ring turning around a brand mark.
  <>
    <circle className={s.spin} cx="32" cy="32" r="27" fill="none" stroke={VIOLET} strokeWidth="5" strokeDasharray="34 9" />
    <circle className={s.pop} cx="32" cy="32" r="13" fill={AMBER} />
    <path d="m26 32 4 4 8-8" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </>,
  // 11 Reel: a feed scrolling behind a play button.
  <>
    <rect x="14" y="3" width="36" height="58" rx="8" fill={INK} />
    <clipPath id={clip}><rect x="17" y="7" width="30" height="50" rx="5" /></clipPath>
    <g clipPath={`url(#${clip})`}><g className={s.scroll}>
      {[BLUE, PINK, AMBER, GREEN].map((c, n) => <rect key={c} x="17" y={7 + n * 22} width="30" height="20" fill={c} />)}
    </g></g>
    <circle cx="32" cy="32" r="10" fill="#fff" /><path d="m29 27 9 5-9 5z" fill={INK} />
  </>,
  // 12 Funnel: people drop in, one enquiry drops out.
  <>
    {[BLUE, PINK, GREEN].map((c, n) => <circle key={c} className={s.hop} style={wait(n * 0.2)} cx={18 + n * 14} cy="10" r="5" fill={c} />)}
    <path d="M6 20h52L39 40v12l-14 6V40z" fill={VIOLET} />
    <circle className={s.pop} cx="50" cy="50" r="8" fill={AMBER} />
  </>,
  // 13 Report: bars climbing with a trend line.
  <>
    {([[8, 38, 18, BLUE], [22, 30, 26, VIOLET], [36, 22, 34, PINK], [50, 10, 46, GREEN]] as const).map(([x, y, h, c], n) => (
      <rect key={x} className={s.rise} style={wait(n * 0.18)} x={x - 3} y={y} width="10" height={h} rx="3" fill={c} />
    ))}
    <path className={s.draw} pathLength={1} d="M6 30 22 20l14-6L52 4" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </>,
  // 14 Calendar: posting days filling in.
  <>
    <rect x="5" y="9" width="54" height="50" rx="9" fill="#cdd5ee" /><path d="M5 18a9 9 0 0 1 9-9h36a9 9 0 0 1 9 9v5H5z" fill={INK} />
    <path d="M18 4v10M46 4v10" stroke={AMBER} strokeWidth="5" strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
      <rect key={n} className={s.pop} style={wait(n * 0.14)} x={11 + (n % 4) * 11} y={29 + Math.floor(n / 4) * 13} width="9" height="9" rx="3" fill={[PINK, BLUE, GREEN, VIOLET][n % 4]} />
    ))}
  </>,
  // 15 Megaphone calling out.
  <>
    <g className={s.float}><path d="M6 26h10l24-14v40L16 38H6z" fill={BLUE} /><path d="M14 38h9l3 18h-9z" fill={INK} /></g>
    {([["M46 24a11 11 0 0 1 0 16", PINK], ["M52 17a21 21 0 0 1 0 30", AMBER]] as const).map(([p, c], n) => (
      <path key={c} className={s.blink} style={wait(n * 0.3)} d={p} fill="none" stroke={c} strokeWidth="4.5" strokeLinecap="round" />
    ))}
  </>,
];

export default function CardArt({ index, className = "" }: { index: number; className?: string }) {
  // One id per instance: the same drawing appears in the hero and in the cards.
  const clip = useId();
  return (
    <svg className={`${s.art} ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      {art(clip)[index]}
    </svg>
  );
}
