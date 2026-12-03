"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Instagram-style story viewer, opened by tapping the profile picture in
// <InstagramCaseStudy>. Tap-through slides with a segmented progress bar
// and soft cross-fades: tap the right side for next, the left for back,
// press and hold to pause. Built in plain CSS/React rather than pulling in
// a component kit -- the project has no Tailwind/shadcn and keeps
// dependencies at zero for UI like this.
//
// Each slide's countdown is the CSS animation on its progress segment;
// its animationend advances. Pausing just pauses that animation, so the
// bar and the actual timing can never drift apart.

const SLIDE_MS = 5000;
// A press shorter than this is a tap (navigate); longer is a hold (pause).
const HOLD_MS = 220;

const styles = `
.story-overlay {
  position: fixed; inset: 0; z-index: 450;
  display: flex; align-items: center; justify-content: center;
  background: rgb(0 0 0 / 92%);
  animation: story-overlay-in 260ms ease-out both;
}
@keyframes story-overlay-in { from { opacity: 0; } to { opacity: 1; } }

.story-frame {
  position: relative;
  width: min(100vw, calc(100dvh * 9 / 16), 430px);
  height: min(100dvh, calc(100vw * 16 / 9), 764px);
  overflow: hidden;
  background: #000;
  user-select: none; -webkit-user-select: none;
  touch-action: manipulation;
  animation: story-frame-in 420ms cubic-bezier(0.16, 1, 0.3, 1) both;
}
@media (min-width: 640px) { .story-frame { border-radius: 14px; } }
@keyframes story-frame-in { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: none; } }

/* each slide: the post shown whole (contain) over a blurred, zoomed copy
   of itself, so 4:5 posts fill the 9:16 frame without being cropped */
.story-slide { position: absolute; inset: 0; animation: story-slide-in 480ms cubic-bezier(0.16, 1, 0.3, 1) both; }
.story-slide-bg { position: absolute; inset: -10%; width: 120%; height: 120%; object-fit: cover; filter: blur(28px) brightness(0.55); }
.story-slide-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
@keyframes story-slide-in { from { opacity: 0; transform: scale(1.04); } to { opacity: 1; transform: none; } }

/* top scrim so the bars and header stay legible on bright posts */
.story-top {
  position: absolute; left: 0; right: 0; top: 0; z-index: 2;
  padding: 10px 10px 28px;
  background: linear-gradient(to bottom, rgb(0 0 0 / 55%), transparent);
  pointer-events: none;
}
.story-bars { display: flex; gap: 4px; }
.story-bar { flex: 1; height: 2.5px; border-radius: 2px; background: rgb(255 255 255 / 35%); overflow: hidden; }
.story-bar-fill { display: block; height: 100%; background: #fff; transform-origin: left center; transform: scaleX(0); }
.story-bar.done .story-bar-fill { transform: scaleX(1); }
.story-bar.active .story-bar-fill { animation: story-bar var(--slide-ms) linear forwards; }
.story-frame[data-paused] .story-bar.active .story-bar-fill { animation-play-state: paused; }
@keyframes story-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }

.story-head { display: flex; align-items: center; gap: 10px; margin-top: 12px; }
.story-head-avatar { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; background: #222; border: 1.5px solid rgb(255 255 255 / 85%); }
.story-head-name { font-size: 14px; font-weight: 600; color: #fff; text-shadow: 0 1px 2px rgb(0 0 0 / 40%); }
.story-head-paused { font-size: 12px; color: rgb(255 255 255 / 75%); opacity: 0; transition: opacity 160ms ease-out; }
.story-frame[data-paused] .story-head-paused { opacity: 1; }
.story-close {
  pointer-events: auto;
  margin-left: auto;
  width: 40px; height: 40px; border-radius: 50%; border: none;
  display: flex; align-items: center; justify-content: center;
  background: transparent; color: #fff; cursor: pointer;
}
.story-close:hover { background: rgb(255 255 255 / 15%); }
.story-close:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

/* tap zones: left third goes back, the rest goes forward */
.story-tap { position: absolute; top: 0; bottom: 0; z-index: 1; border: none; background: transparent; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.story-tap--prev { left: 0; width: 33%; }
.story-tap--next { right: 0; width: 67%; }
.story-tap:focus-visible { outline: 2px solid rgb(255 255 255 / 70%); outline-offset: -4px; }

@media (prefers-reduced-motion: reduce) {
  .story-overlay, .story-frame, .story-slide { animation: none; }
}
`;

interface Props {
  slides: string[];
  name: string;
  avatarSrc: string;
  onClose: () => void;
}

export default function StoryPlayer({ slides, name, avatarSrc, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pressTimer = useRef<number | null>(null);
  const wasHold = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const next = useCallback(() => {
    if (index >= slides.length - 1) onClose();
    else setIndex(index + 1);
  }, [index, slides.length, onClose]);
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  // Keyboard: arrows step, Space pauses, Escape closes. Capture phase +
  // stopPropagation so the profile lightbox / case-study modal underneath
  // don't also react to the same key.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === " ") {
        e.preventDefault();
        setHeld((h) => !h);
      } else return;
      e.stopPropagation();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [next, prev, onClose]);

  // Pause while the tab is in the background.
  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  // Warm the next slide so the cross-fade never waits on the network.
  useEffect(() => {
    const upcoming = slides[index + 1];
    if (upcoming) new window.Image().src = upcoming;
  }, [index, slides]);

  const pressStart = () => {
    wasHold.current = false;
    pressTimer.current = window.setTimeout(() => {
      wasHold.current = true;
      setHeld(true);
    }, HOLD_MS);
  };
  const pressEnd = () => {
    if (pressTimer.current !== null) window.clearTimeout(pressTimer.current);
    pressTimer.current = null;
    if (wasHold.current) setHeld(false);
  };
  // A click after a hold is the release of that hold, not a tap.
  const tap = (go: () => void) => () => {
    if (wasHold.current) {
      wasHold.current = false;
      return;
    }
    go();
  };

  const paused = held || hidden;
  const src = slides[index];

  return (
    <div className="story-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${name} story`}>
      <style>{styles}</style>
      <div
        className="story-frame"
        data-paused={paused ? "" : undefined}
        style={{ "--slide-ms": `${SLIDE_MS}ms` } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={pressStart}
        onPointerUp={pressEnd}
        onPointerCancel={pressEnd}
        onPointerLeave={pressEnd}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="story-slide" key={index}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="story-slide-bg" src={src} alt="" aria-hidden="true" draggable={false} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="story-slide-img" src={src} alt={`${name} story ${index + 1} of ${slides.length}`} draggable={false} />
        </div>

        <button type="button" className="story-tap story-tap--prev" aria-label="Previous" onClick={tap(prev)} />
        <button type="button" className="story-tap story-tap--next" aria-label="Next" onClick={tap(next)} />

        <div className="story-top">
          <div className="story-bars" aria-hidden="true">
            {slides.map((_, i) => (
              <span key={i} className={`story-bar${i < index ? " done" : ""}${i === index ? " active" : ""}`}>
                <span
                  className="story-bar-fill"
                  // re-key the active fill per slide so its countdown restarts
                  key={i === index ? `a${index}` : i}
                  onAnimationEnd={i === index ? next : undefined}
                />
              </span>
            ))}
          </div>
          <div className="story-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="story-head-avatar" src={avatarSrc} alt="" />
            <span className="story-head-name">{name}</span>
            <span className="story-head-paused">Paused</span>
            <button
              ref={closeRef}
              type="button"
              className="story-close"
              aria-label="Close story"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onClose}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
