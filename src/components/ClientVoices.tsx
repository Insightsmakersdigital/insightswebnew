"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "../data/site";

// How long each voice stays up before the index advances. The countdown is
// the CSS animation on the active row's hairline (.voice-row-timer), and
// its animationend is what advances -- so the visible timer and the actual
// switch can never drift apart.
const DWELL_MS = 7000;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

// Break the quote into words, each word into parts that are inside or
// outside the key phrase. The key phrase is set in full ink, the rest stays
// dimmed (same two-tone voice as the team / FAQ headings). Splitting per
// word, not per phrase, keeps punctuation that touches the key phrase
// ("coming,") on the same unbreakable word instead of wrapping alone.
function words(t: Testimonial) {
  const start = t.quote.indexOf(t.key);
  const end = start < 0 ? -1 : start + t.key.length;
  const out: { text: string; key: boolean }[][] = [];
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(t.quote))) {
    const from = m.index;
    const to = from + m[0].length;
    const parts: { text: string; key: boolean }[] = [];
    let i = from;
    for (const cut of [start, end, to]) {
      if (cut > i && cut <= to) {
        parts.push({ text: t.quote.slice(i, cut), key: i >= start && i < end });
        i = cut;
      }
    }
    if (i < to) parts.push({ text: t.quote.slice(i, to), key: i >= start && i < end });
    out.push(parts);
  }
  return out;
}

export default function ClientVoices({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  // true once the visitor has picked a voice themselves -- autoplay stops
  // for good so we never yank away something they chose to read.
  const [userDriven, setUserDriven] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Which edges of the index list have more rows hidden past them -- drives
  // the fade mask so the list says "there's more" only when there is.
  const [edges, setEdges] = useState({ start: false, end: false });
  const measureEdges = useCallback(() => {
    const list = indexRef.current;
    if (!list) return;
    const horizontal = list.scrollWidth > list.clientWidth + 1;
    const pos = horizontal ? list.scrollLeft : list.scrollTop;
    const max = horizontal ? list.scrollWidth - list.clientWidth : list.scrollHeight - list.clientHeight;
    const next = { start: pos > 2, end: max - pos > 2 };
    setEdges((e) => (e.start === next.start && e.end === next.end ? e : next));
  }, []);

  useEffect(() => {
    measureEdges();
    const list = indexRef.current;
    if (!list) return;
    const ro = new ResizeObserver(measureEdges);
    ro.observe(list);
    return () => ro.disconnect();
  }, [measureEdges]);

  // Keep the active row visible inside the index list: a sideways strip on
  // mobile, a fixed-height scrolling column on desktop. Only scrolls the
  // list, and only when the row is out of view -- scrollIntoView would also
  // scroll the page, which autoplay must never do.
  useEffect(() => {
    const list = indexRef.current;
    const row = list?.children[active] as HTMLElement | undefined;
    if (!list || !row) return;
    const behavior: ScrollBehavior = reducedMotion ? "auto" : "smooth";
    if (list.scrollWidth > list.clientWidth + 1) {
      list.scrollTo({ left: row.offsetLeft - list.clientWidth / 2 + row.clientWidth / 2, behavior });
    } else if (list.scrollHeight > list.clientHeight + 1) {
      const top = row.offsetTop;
      const bottom = top + row.offsetHeight;
      // keep a row's worth of breathing room so the active row never sits under the fade
      const pad = row.offsetHeight;
      if (top < list.scrollTop + pad || bottom > list.scrollTop + list.clientHeight - pad) {
        list.scrollTo({ top: top - list.clientHeight / 2 + row.offsetHeight / 2, behavior });
      }
    }
  }, [active, reducedMotion]);

  const autoplay = !reducedMotion && !userDriven;
  const paused = !inView || hovered || focused;

  const go = useCallback(
    (i: number) => {
      setUserDriven(true);
      setActive(((i % items.length) + items.length) % items.length);
    },
    [items.length],
  );

  const advance = useCallback(() => setActive((i) => (i + 1) % items.length), [items.length]);

  const t = items[active];
  const quoteWords = words(t);
  const who = t.name ?? t.company;
  const whoSub = t.name ? [t.role, t.company].filter(Boolean).join(", ") : t.service;

  return (
    <div
      ref={rootRef}
      className="voices-body"
      data-autoplay={autoplay ? "" : undefined}
      data-paused={paused ? "" : undefined}
      style={{ "--dwell": `${DWELL_MS}ms` } as React.CSSProperties}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <ol
        ref={indexRef}
        className="voices-index"
        aria-label="Clients"
        data-more-start={edges.start ? "" : undefined}
        data-more-end={edges.end ? "" : undefined}
        onScroll={measureEdges}
      >
        {items.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              className="voice-row"
              aria-pressed={i === active}
              aria-controls="voice-stage"
              onClick={() => go(i)}
            >
              <span className="voice-row-num">{pad(i + 1)}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="voice-row-logo" src={item.logo} alt="" width={28} height={28} loading="lazy" />
              <span className="voice-row-text">
                <span className="voice-row-name">{item.name ?? item.company.replace(/ (Thrissur|Thiruvananthapuram|Koramangala|Calicut|Kannur)$/, "")}</span>
                <span className="voice-row-meta">{item.name ? item.company : item.place}</span>
              </span>
              {i === active && autoplay && <span className="voice-row-timer" aria-hidden="true" onAnimationEnd={advance} />}
            </button>
          </li>
        ))}
      </ol>

      <figure id="voice-stage" className="voices-stage" aria-live={autoplay && !paused ? "off" : "polite"}>
        <div className="voice-meta" key={`meta-${t.id}`}>
          <span className="voice-service">{t.service}</span>
          <span className="voice-dot" aria-hidden="true" />
          <span className="voice-place">{t.place}</span>
        </div>

        <blockquote className="voice-quote" key={`q-${t.id}`} style={{ "--words": quoteWords.length } as React.CSSProperties}>
          <p>
            {quoteWords.map((parts, w) => (
              <span key={w}>
                <span className="voice-word" style={{ "--i": w } as React.CSSProperties}>
                  {parts.map((part, k) => (
                    <span key={k} className={part.key ? "voice-key" : "voice-dim"}>
                      {part.text}
                    </span>
                  ))}
                </span>{" "}
              </span>
            ))}
          </p>
          {/* five gold stars, landing one by one once the last word is in */}
          <span className="voice-stars" role="img" aria-label="Rated 5 out of 5">
            {[0, 1, 2, 3, 4].map((s) => (
              <svg key={s} viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" style={{ "--s": s } as React.CSSProperties}>
                <path d="M12 2.6l2.85 6.03 6.6.8-4.87 4.54 1.26 6.53L12 17.3l-5.84 3.2 1.26-6.53L2.55 9.43l6.6-.8z" />
              </svg>
            ))}
          </span>
        </blockquote>

        <figcaption className="voice-foot">
          <span className="voice-who" key={`who-${t.id}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="voice-logo" src={t.logo} alt="" width={48} height={48} />
            <span>
              <span className="voice-name">{who}</span>
              <span className="voice-sub">{whoSub}</span>
            </span>
          </span>

          <span className="voice-nav">
            <button type="button" className="voice-nav-btn" onClick={() => go(active - 1)} aria-label="Previous client">
              <span aria-hidden="true">←</span>
            </button>
            <span className="voice-counter">
              {pad(active + 1)} <span className="dim">/ {pad(items.length)}</span>
            </span>
            <button type="button" className="voice-nav-btn solid" onClick={() => go(active + 1)} aria-label="Next client">
              <span aria-hidden="true">→</span>
            </button>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
