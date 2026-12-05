"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { animate as rawAnimate, inView, stagger } from "motion";

// Motion's vanilla animate(element, keyframes) overload types its
// keyframes as DOMKeyframesDefinition, which explicitly omits x/y/z
// (framer-motion/dom excludes them from CSSStyleDeclarationWithTransform,
// almost certainly to avoid colliding with SVG's own x/y attributes) --
// even though the runtime fully supports them as transform shortcuts.
// Every call in this file relies on that runtime behavior (x/y/scale/
// opacity on plain elements), so animate is retyped once here rather
// than fighting the same upstream mismatch at every call site.
const animate = rawAnimate as unknown as (
  target: Element | Element[] | NodeListOf<Element> | string | null | undefined,
  keyframes: Record<string, unknown>,
  options?: Record<string, unknown>
) => ReturnType<typeof rawAnimate>;

// Shared chrome behavior needed on every page — reveal-on-scroll,
// magnetic buttons, back-to-top, year. The intro loader lives in its own
// IntroLoader component (see that file for why). Ported verbatim from
// BaseLayout.astro's inline <script>, run once on mount instead of once per
// page load, and skipped entirely under prefers-reduced-motion.
export default function SiteChrome() {
  const pathname = usePathname();

  // Per-page bindings: reveal-on-scroll, magnetic buttons,
  // back-to-top, year. Re-runs on every client-side route change since
  // each page swaps in its own Header/Footer/.reveal nodes under this
  // persistent root layout.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Phones show the home hero immediately (see the matching rule in
    // globals.css): waiting for this script to reveal the first screen
    // was the main cause of the slow mobile LCP. Everything below the
    // hero keeps its scroll reveal.
    const isPhone = window.matchMedia("(max-width: 767.98px)").matches;
    const skip = (el: Element) => isPhone && !!el.closest(".hero");
    const easeReveal = [0.75, 0, 0.25, 1] as const;
    const revealDuration = 0.8;
    const inViewOptions = { amount: 0.15, margin: "0px 0px -8% 0px" } as const;

    // Every listener attached below is torn down in this effect's cleanup,
    // so React dev mode's StrictMode double-invoke can't leave two of them
    // on the same element.
    const cleanups: Array<() => void> = [];

    // Every one of these elements starts in a deliberately hidden CSS
    // state (opacity:0 / translateY / clipped) and only becomes visible
    // once its IntersectionObserver-driven reveal fires below -- that's
    // the no-FOUC design. But it means a missed trigger doesn't just skip
    // an animation, it leaves real page text permanently invisible. That
    // can happen (Chrome DevTools' device-emulation toggle in particular
    // doesn't always reliably re-fire scroll observers the way a real
    // device load does). revealedEls tracks what the observer actually
    // caught; the timeout below force-shows anything it didn't, so text
    // can never get stuck hidden regardless of the cause.
    const revealedEls = new WeakSet<Element>();

    if (!reduceMotion) {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (skip(el)) return;
        inView(
          el,
          () => {
            revealedEls.add(el);
            animate(el, { opacity: [0, 1], transform: ["translateY(56px)", "translateY(0px)"] }, { duration: revealDuration, easing: easeReveal });
          },
          inViewOptions
        );
      });

      let lineIndex = 0;
      document.querySelectorAll<HTMLElement>(".reveal-line").forEach((line) => {
        const span = line.querySelector("span");
        if (!span || skip(line)) return;
        const delay = (lineIndex++ % 3) * 0.07;
        inView(
          line,
          () => {
            revealedEls.add(line);
            animate(span, { transform: ["translateY(110%)", "translateY(0%)"] }, { duration: revealDuration, easing: easeReveal, delay });
          },
          inViewOptions
        );
      });

      document.querySelectorAll<HTMLElement>(".reveal-words").forEach((group) => {
        const words = group.querySelectorAll<HTMLElement>(".word-mask > span");
        if (!words.length) return;
        inView(
          group,
          () => {
            revealedEls.add(group);
            animate(words, { transform: ["translateY(110%)", "translateY(0%)"] }, { duration: revealDuration, easing: easeReveal, delay: stagger(0.055) });
          },
          { amount: 0.3 }
        );
      });
    }

    const revealFallbackId = window.setTimeout(
      () => {
        document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
          if (!revealedEls.has(el)) animate(el, { opacity: 1, transform: "none" }, { duration: 0 });
        });
        document.querySelectorAll<HTMLElement>(".reveal-line").forEach((line) => {
          const span = line.querySelector<HTMLElement>("span");
          if (span && !revealedEls.has(line)) animate(span, { transform: "none" }, { duration: 0 });
        });
        document.querySelectorAll<HTMLElement>(".reveal-words").forEach((group) => {
          const words = group.querySelectorAll<HTMLElement>(".word-mask > span");
          if (words.length && !revealedEls.has(group)) animate(words, { transform: "none" }, { duration: 0 });
        });
      },
      reduceMotion ? 0 : 2500
    );
    cleanups.push(() => window.clearTimeout(revealFallbackId));

    function animateCount(el: Element) {
      const target = parseFloat((el as HTMLElement).dataset.count ?? "0");
      const decimal = (el as HTMLElement).dataset.decimal;
      const duration = 1400;
      const start = performance.now();

      function frame(now: number) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = target * eased;
        el.textContent = decimal !== undefined ? `${Math.floor(value)}.${decimal}` : Math.round(value).toLocaleString();
        if (t < 1) requestAnimationFrame(frame);
        else el.textContent = decimal !== undefined ? `${target}.${decimal}` : target.toLocaleString();
      }
      requestAnimationFrame(frame);
    }

    const countEls = document.querySelectorAll("[data-count]");
    let countIo: IntersectionObserver | undefined;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      countEls.forEach((el) => {
        const target = (el as HTMLElement).dataset.count ?? "0";
        const decimal = (el as HTMLElement).dataset.decimal;
        el.textContent = decimal !== undefined ? `${target}.${decimal}` : Number(target).toLocaleString();
      });
    } else {
      countIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              countIo?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      countEls.forEach((el) => countIo?.observe(el));
    }

    const glow = document.getElementById("ctaGlow");
    if (glow && !reduceMotion && matchMedia("(hover: hover)").matches) {
      let rect: DOMRect | null = null;
      let pendingX = 0;
      let pendingY = 0;
      let rafId = 0;

      const flush = () => {
        rafId = 0;
        glow.style.transform = `translate3d(${pendingX}px, ${pendingY}px, 0) translate(-50%, -50%)`;
      };

      document.querySelectorAll<HTMLElement>(".magnetic").forEach((btn) => {
        const strength = 14;
        const onEnter = () => {
          rect = btn.getBoundingClientRect();
          glow.style.opacity = "1";
        };
        const onMove = (e: MouseEvent) => {
          if (!rect) rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          btn.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
          pendingX = e.clientX;
          pendingY = e.clientY;
          if (!rafId) rafId = requestAnimationFrame(flush);
        };
        const onLeave = () => {
          btn.style.transform = "translate(0,0)";
          glow.style.opacity = "0";
          rect = null;
        };
        btn.addEventListener("mouseenter", onEnter);
        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mouseenter", onEnter);
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    const toTop = document.getElementById("toTop");
    const handleToTop = () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    };
    toTop?.addEventListener("click", handleToTop);

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    return () => {
      countIo?.disconnect();
      toTop?.removeEventListener("click", handleToTop);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
