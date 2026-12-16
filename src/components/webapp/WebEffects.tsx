"use client";

import { useEffect } from "react";
import { pushEvent } from "./leadUtils";

// Page-wide behaviour for /landing/web-app:
//   - GTM events: tel: links fire `call_click`, wa.me links `whatsapp_click`
//     (with data-loc, so you can see which button earns the calls).
//   - [data-web-in]: fades up once and gets data-in, which also triggers the
//     SVG draw-ins in the CSS.
//   - [data-web-count]: counts up once from 0.
//   - [data-rail]: sets --rail (0..1) as the section scrolls, for the process line.
//   - [data-magnet]: buttons lean a few px toward a mouse pointer.
// The server HTML is complete without any of this. Elements are only armed
// (data-armed) here, so with JS off or reduced motion everything just shows.
export default function WebEffects({ page }: { page: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const loc = a.getAttribute("data-loc") ?? "";
      if (href.startsWith("tel:")) pushEvent("call_click", { page, number: href.slice(4), location: loc });
      else if (href.includes("wa.me")) pushEvent("whatsapp_click", { page, location: loc });
    };
    document.addEventListener("click", onClick);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [() => document.removeEventListener("click", onClick)];
    if (reduce) return () => cleanups.forEach((c) => c());

    const frames = new Set<number>();
    const count = (el: HTMLElement) => {
      const target = Number(el.dataset.webCount);
      const suffix = el.dataset.webSuffix ?? "";
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        el.textContent = `${Math.round(target * (1 - Math.pow(1 - t, 4)))}${suffix}`;
        if (t < 1) frames.add(requestAnimationFrame(tick));
        else el.textContent = `${target}${suffix}`;
      };
      el.textContent = `0${suffix}`;
      frames.add(requestAnimationFrame(tick));
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          const el = en.target as HTMLElement;
          el.setAttribute("data-in", "");
          el.querySelectorAll<HTMLElement>("[data-web-count]").forEach(count);
          if (el.dataset.webCount !== undefined) count(el);
        });
      },
      { threshold: 0.25, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll<HTMLElement>("[data-web-in]").forEach((el) => {
      el.setAttribute("data-armed", "");
      io.observe(el);
    });
    cleanups.push(() => io.disconnect(), () => frames.forEach((f) => cancelAnimationFrame(f)));

    // scroll-linked rail
    const rails = Array.from(document.querySelectorAll<HTMLElement>("[data-rail]"));
    if (rails.length) {
      let raf = 0;
      const update = () => {
        raf = 0;
        const vh = window.innerHeight;
        rails.forEach((r) => {
          const b = r.getBoundingClientRect();
          const p = (vh * 0.62 - b.top) / Math.max(1, b.height);
          r.style.setProperty("--rail", String(Math.min(1, Math.max(0, p))));
        });
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        cancelAnimationFrame(raf);
      });
    }

    // magnetic buttons (mouse only)
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnet]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) / r.width;
          const y = (e.clientY - (r.top + r.height / 2)) / r.height;
          el.style.transform = `translate(${(x * 10).toFixed(1)}px, ${(y * 8).toFixed(1)}px)`;
        };
        const leave = () => {
          el.style.transform = "";
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    return () => cleanups.forEach((c) => c());
  }, [page]);

  return null;
}
