"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { SITE_SHORT, type WorkItem } from "../data/site";
import styles from "./WebStartPage.module.css";

export type SiteItem = WorkItem & { website: NonNullable<WorkItem["website"]> };

// History-state key: opening a site pushes one entry, so the phone's Back
// button closes the site instead of leaving the page.
const HISTORY_KEY = "openWebsite";

const siteName = (site: SiteItem) => site.cardName ?? site.name;
const prettyUrl = (url: string) => url.replace(/^https?:\/\/|\/$/g, "");

// The websites half of /work/web-app: a browser start page with one pinned
// shortcut per client. Opening one fills the whole window with the live
// site in a frame. A new site is an icon plus WorkItem.website in data/site.ts.
export default function WebStartPage({ sites }: { sites: SiteItem[] }) {
  const [query, setQuery] = useState("");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  // Where the clicked shortcut sat, so the full-screen view can grow from it.
  const [origin, setOrigin] = useState<CSSProperties>({});
  const shortcutRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpened = useRef<string | null>(null);
  const pushed = useRef(false);

  const needle = query.trim().toLowerCase();
  const matches = needle
    ? sites.filter((s) => `${siteName(s)} ${s.project} ${s.website.summary}`.toLowerCase().includes(needle))
    : sites;
  const active = sites.find((s) => s.slug === openSlug) ?? null;

  useEffect(() => {
    // Back closes the open site; Forward reopens it.
    const onPop = (e: PopStateEvent) => {
      const slug: string | null = e.state?.[HISTORY_KEY] ?? null;
      pushed.current = !!slug;
      setOrigin({});
      setOpenSlug(slug);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (openSlug || !lastOpened.current) return;
    shortcutRefs.current[lastOpened.current]?.focus({ preventScroll: true });
    // Go back only after the frame is gone: links followed inside it add
    // history entries, and back() would otherwise just navigate the frame.
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    }
  }, [openSlug]);

  function open(slug: string, from: HTMLElement | null) {
    const r = from?.getBoundingClientRect();
    setOrigin(
      r
        ? ({
            "--from-top": `${r.top}px`,
            "--from-right": `${window.innerWidth - r.right}px`,
            "--from-bottom": `${window.innerHeight - r.bottom}px`,
            "--from-left": `${r.left}px`,
          } as CSSProperties)
        : {}
    );
    lastOpened.current = slug;
    window.history.pushState({ ...window.history.state, [HISTORY_KEY]: slug }, "");
    pushed.current = true;
    setOpenSlug(slug);
  }

  const close = useCallback(() => setOpenSlug(null), []);

  return (
    <div className={styles.window}>
      <div className={styles.titlebar} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.newTab}>New tab</span>
      </div>

      <div className={styles.home}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.logo} src="/logo.webp" alt={SITE_SHORT} width={400} height={120} />

        <form
          className={styles.search}
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (needle && matches[0]) open(matches[0].slug, shortcutRefs.current[matches[0].slug]);
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search our websites"
            aria-label="Search our websites"
            autoComplete="off"
            enterKeyHint="go"
          />
        </form>

        {matches.length > 0 ? (
          <ul className={styles.shortcuts}>
            {matches.map((site) => (
              <li key={site.slug}>
                <button
                  type="button"
                  ref={(el) => {
                    shortcutRefs.current[site.slug] = el;
                  }}
                  onClick={(e) => open(site.slug, e.currentTarget)}
                >
                  <span className={styles.tile}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={site.website.icon} alt="" width={64} height={64} loading="lazy" />
                  </span>
                  <span className={styles.label}>{siteName(site)}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.noMatch}>
            <p>No website matches &ldquo;{query.trim()}&rdquo;.</p>
            <button type="button" onClick={() => setQuery("")}>
              Show all websites
            </button>
          </div>
        )}
        <p className="sr-status" role="status">
          {needle ? `${matches.length} ${matches.length === 1 ? "website" : "websites"} found` : ""}
        </p>

        <Link href="/contact" className={styles.cta}>
          Want yours on this page? <strong>Start a project</strong> <span aria-hidden="true">→</span>
        </Link>
      </div>

      {active && <FullScreenSite key={active.slug} site={active} origin={origin} onClose={close} />}
    </div>
  );
}

// A modal <dialog>: sits above the site header, traps focus and handles
// Escape without extra code.
function FullScreenSite({ site, origin, onClose }: { site: SiteItem; origin: CSSProperties; onClose: () => void }) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [loaded, setLoaded] = useState(false);
  // The loader stays long enough to assemble the logo once, and gives way
  // after 8s even if a slow asset still hasn't fired the frame's load event.
  const [elapsed, setElapsed] = useState<"none" | "min" | "max">("none");
  // Bumped by Reload: a new key remounts the frame.
  const [visit, setVisit] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const { url, loader } = site.website;
  const ready = elapsed === "max" || (loaded && elapsed === "min");
  const mobile = device === "mobile";
  const name = siteName(site);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const min = window.setTimeout(() => setElapsed("min"), 1600);
    const max = window.setTimeout(() => setElapsed("max"), 8000);
    return () => {
      window.clearTimeout(min);
      window.clearTimeout(max);
    };
  }, [visit]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.full}
      style={origin}
      aria-label={`${name} website`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className={styles.chrome}>
        <div className={styles.tabRow}>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close website">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <span className={styles.tab}>{name}</span>
        </div>
        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.close}
            aria-label="Reload website"
            onClick={() => {
              setLoaded(false);
              setElapsed("none");
              setVisit((v) => v + 1);
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5" />
            </svg>
          </button>
          <span className={styles.address}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.website.icon} alt="" width={20} height={20} />
            <span>{prettyUrl(url)}</span>
          </span>
          <span className={styles.devices} role="group" aria-label="Screen size">
            <button type="button" aria-pressed={!mobile} onClick={() => setDevice("desktop")}>
              Desktop
            </button>
            <button type="button" aria-pressed={mobile} onClick={() => setDevice("mobile")}>
              Mobile
            </button>
          </span>
          <a className={styles.action} href={url} target="_blank" rel="noopener noreferrer">
            Open in new tab
          </a>
          <Link href="/contact" className={`${styles.action} ${styles.primary}`}>
            Start a project
          </Link>
        </div>
      </div>

      <div className={styles.page}>
        <div className={styles.loading} data-ready={ready} style={{ background: loader.bg }} role="status" aria-label={ready ? "" : `Loading ${name}`}>
          {/* Keyed so Reload replays it from the start. */}
          <div key={visit} className={styles.loaderLogo} style={{ aspectRatio: `${loader.width} / ${loader.height}` }} aria-hidden="true">
            {loader.parts.map((part, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={part.clip}
                src={loader.src}
                alt=""
                style={{ clipPath: part.clip, transformOrigin: part.origin, animationDelay: `${i * 120}ms`, "--from": part.from } as CSSProperties}
              />
            ))}
          </div>
        </div>
        <iframe
          key={visit}
          className={mobile ? styles.frameMobile : styles.frame}
          src={url}
          title={`${name} live website`}
          onLoad={() => setLoaded(true)}
        />
      </div>
    </dialog>
  );
}
