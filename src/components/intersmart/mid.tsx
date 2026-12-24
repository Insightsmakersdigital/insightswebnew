"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { A, I, reels } from "./data";
import { useLanding } from "./landing";
import SpotlightCard from "./SpotlightCard";
import CardArt from "./CardArt";
import cardArt from "./CardArt.module.css";

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mTle">
      {children}
      <span className="dots"><i /><i /><i /></span>
    </h2>
  );
}

const ico = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, className: "shrink-0" } as const;
// One icon per kind of service tab.
const tabIcons = {
  ads: <svg {...ico}><path d="M3 11v3l12 4V6L3 11zM15 8a4 4 0 0 1 0 8M7 15v4h3v-3" /></svg>,
  app: <svg {...ico}><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18h2" /></svg>,
  web: <svg {...ico}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></svg>,
  brand: <svg {...ico}><path d="M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.5 7.5" /><circle cx="11" cy="11" r="2" /></svg>,
  social: <svg {...ico}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>,
  seo: <svg {...ico}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4M8 12.5l2-2 2 1.5 2.5-3" /></svg>,
  video: <svg {...ico}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5.5 3-5.5 3z" /></svg>,
};

/** One Instagram embed at a time, so the page never loads them all at once. */
function ReelViewer() {
  const [at, setAt] = useState(0);
  const go = (step: number) => setAt((v) => (v + step + reels.length) % reels.length);
  const arrow = "absolute top-[calc(50%-36px)] z-10 grid h-[40px] w-[40px] place-items-center rounded-full border border-[#cfd3da] bg-white text-[18px] shadow-md transition-colors hover:border-black hover:bg-black hover:text-white";
  return (
    // Arrows sit beside the card on wide screens and over its edges on phones.
    <div className="relative mx-auto mt-8 w-full max-w-[356px] shrink-0 lg:mx-[50px] lg:w-[356px]">
      <button type="button" onClick={() => go(-1)} aria-label="Previous video" className={`${arrow} left-3 lg:left-[-50px]`}>←</button>
      <button type="button" onClick={() => go(1)} aria-label="Next video" className={`${arrow} right-3 lg:right-[-50px]`}>→</button>
      <div className="card p-2">
      {/* Instagram draws a 9:16 reel inside a 4:5 box with black sides, under a 55px
          header. We cannot style inside the embed, so this window crops to the video:
          the frame is 64/45 as wide as the window and pulled left and up. */}
      <div data-crop className="relative aspect-[9/16] w-full rounded-[16px] bg-black" style={{ overflow: "clip" }}>
        {/* The key swaps the whole frame, which also stops the previous video. */}
        <iframe
          key={reels[at]}
          src={`https://www.instagram.com/${reels[at]}/embed/`}
          title={`Insights Marketers on Instagram, ${at + 1} of ${reels.length}`}
          loading="lazy"
          scrolling="no"
          allowFullScreen
          className="absolute border-0"
          style={{ width: "142.222%", maxWidth: "none", left: "-21.111%", top: -55, height: "calc(100% + 240px)" }}
        />
      </div>
      <div className="flex justify-center pt-2">
          {reels.map((r, i) => (
            <button key={r} type="button" onClick={() => setAt(i)} aria-label={`Video ${i + 1}`} aria-current={i === at} className="grid h-[24px] min-w-[20px] place-items-center px-1">
              <span className={`block h-[8px] rounded-full transition-all ${i === at ? "w-[22px] bg-black" : "w-[8px] bg-black/20"}`} />
            </button>
          ))}
      </div>
      </div>
    </div>
  );
}

const appShots = [
  ["webapp/beyond-borders-web-app/dashboard.webp", "Beyond Borders: dashboard"],
  ["webapp/beyond-borders-web-app/students.webp", "Beyond Borders: students"],
  ["webapp/beyond-borders-web-app/payments.webp", "Beyond Borders: payments"],
  ["webapp/ikon-engineering/home-1.webp", "IKON Engineering website"],
  ["webapp/dezwell-website/home-1.webp", "Dezwell website"],
] as const;

/** Our own websites and app screens, one at a time. */
function ShotViewer() {
  const [at, setAt] = useState(0);
  const go = (step: number) => setAt((v) => (v + step + appShots.length) % appShots.length);
  const arrow = "grid h-[40px] w-[40px] shrink-0 place-items-center rounded-full border border-[#cfd3da] bg-white text-[18px] transition-colors hover:border-black hover:bg-black hover:text-white";
  return (
    <div className="mx-auto mt-8 w-full max-w-[460px] shrink-0 lg:mx-0 lg:w-[420px]">
      <div className="card p-2">
        <img key={at} src={I(appShots[at][0])} alt={appShots[at][1]} className={`wc-fade h-[380px] w-full rounded-[16px] bg-[#0b3a2d] ${appShots[at][0].includes("beyond-borders") ? "object-contain" : "object-cover object-left-top"}`} />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous project" className={arrow}>←</button>
        <p className="text-center text-[14px]">{appShots[at][1]}</p>
        <button type="button" onClick={() => go(1)} aria-label="Next project" className={arrow}>→</button>
      </div>
    </div>
  );
}

export function Services() {
  const { page, services, serviceFacts, servicesTitle } = useLanding();
  const [tab, setTab] = useState(0);
  const s = services[tab];
  return (
    <section
      id="Services"
      className="bg-services relative overflow-hidden pb-[130px] pt-[80px]"
    >
      <div className="ism-wrap relative">
        <Title>{servicesTitle}</Title>
        <div className="lg:flex lg:items-start lg:gap-[39px]">
        {page === "web-app" ? <ShotViewer /> : <ReelViewer />}
        <div className="mt-[56px] min-w-0 flex-1 lg:mt-8">
          <h3 className="text-[clamp(40px,11vw,64px)] font-normal leading-none">{s.title}</h3>
          <div role="tablist" className="mt-6 flex flex-wrap gap-3">
            {services.map((t, i) => (
              <button
                key={t.tab}
                role="tab"
                aria-selected={i === tab}
                onClick={() => setTab(i)}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition-colors ${
                  i === tab ? "border-black bg-black text-white" : "border-[#cfd3da] bg-white/60 hover:bg-white"
                }`}
              >
                {tabIcons[t.icon]}
                {t.tab}
              </button>
            ))}
          </div>
          <div className="card mt-6 grid gap-x-8 gap-y-6 p-[20px] sm:grid-cols-2">
            {s.items.map(([h, p]) => (
              <div key={h} className="flex gap-3">
                <span className="mt-1 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#eef0f3] text-[12px]">✓</span>
                <div>
                  <h4 className="text-[15px] font-bold">{h}</h4>
                  <p className="mt-1 text-[14px] font-light leading-[17px]">{p}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="card flex flex-1 items-center justify-between gap-5 px-6 py-5" style={{ minWidth: 300 }}>
              {serviceFacts.map(([a, b]) => (
                <div key={a} className="text-[13px] leading-tight">
                  <b className="block text-[16px]">{a}</b>
                  {b}
                </div>
              ))}
            </div>
            <div className="card flex items-center gap-6 px-5 py-4">
              <div><b className="block text-[22px]">60+</b>Brands</div>
              <div className="border-l border-[#ddd] pl-4">
                <b className="block text-[22px]">{page === "web-app" ? "2" : "9"}</b>
                {page === "web-app" ? "App platforms" : "Disciplines"}
              </div>
            </div>
          </div>
          <a href="#SheduleMeeting" className="mt-9 inline-flex items-center gap-2 text-[13px] font-bold">
            <span className="grid h-[40px] w-[40px] place-items-center rounded-full border border-black">
              <img src={A("black-btn.svg")} alt="" className="h-[14px]" />
            </span>
            Find Out More
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}

export function CaseStudies() {
  const { caseStudies, caseIntro, casesTitle } = useLanding();
  return (
    <section id="caseStudies" className="bg-[#f5f7fb] py-[90px]">
      <div className="ism-wrap">
        <Title>{casesTitle}</Title>
        <p className="mt-6 max-w-[620px] text-[18px] font-light leading-[1.3]">
          {caseIntro}
        </p>
        <div className="mt-[56px] space-y-8">
          {caseStudies.map((c, i) => (
            <article key={c.title} className={`grid gap-5 ${i % 2 ? "lg:grid-cols-[340px_1fr]" : "lg:grid-cols-[1fr_340px]"}`}>
              <div className="card overflow-hidden bg-white p-4">
                <img src={I(c.hero)} alt="" className={`${c.thumbs.length ? "h-[340px]" : "h-[436px]"} w-full rounded-xl ${c.heroFit ?? "object-cover object-top"}`} />
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {c.thumbs.map((t) => (
                    <img key={t} src={I(t)} alt="" className="h-[84px] w-full rounded-lg object-cover object-top" />
                  ))}
                </div>
              </div>
              <div className={`card flex flex-col justify-between gap-5 bg-white p-6 ${i % 2 ? "lg:order-first" : ""}`}>
                <div>
                  <img src={I(c.logo)} alt="" className="h-[44px] w-[44px] rounded-lg object-contain" />
                  <h3 className="mt-4 text-[28px] font-medium leading-[1.05]">{c.title}</h3>
                  <p className="mt-3 text-[14px] font-light leading-[1.3]">{c.blurb}</p>
                </div>
                <div className="flex items-end gap-8">
                  <div>
                    <b className="text-[44px] font-medium leading-none">{c.big}</b>
                    <p className="text-[13px]">{c.bigLabel}</p>
                  </div>
                  <div>
                    <b className="text-[28px] font-medium leading-none">{c.small}</b>
                    <p className="max-w-[140px] text-[13px]">{c.smallLabel}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Counts a leading integer up once when it mounts ("60%", "12+"); other text shows as is. */
function Num({ text, delay = 0 }: { text: string; delay?: number }) {
  const hit = text.match(/^(\d+)(.*)$/);
  const to = hit ? Number(hit[1]) : 0;
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!hit || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    setV(0);
    const t0 = performance.now() + delay * 1000;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 900));
      setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, delay]);
  return <>{hit ? `${v}${hit[2]}` : text}</>;
}

/** One large quote at a time; the client logos below show whose turn it is. */
function Spotlight() {
  const { testimonials } = useLanding();
  const [at, setAt] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setAt((at + 1) % testimonials.length), 6000);
    return () => clearTimeout(timer);
  }, [at, hold, testimonials.length]);
  const q = testimonials[at];
  return (
    <div className="mt-8" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <figure key={at} className="wc-fade grid items-center gap-8 rounded-[14px] bg-[#f3f4f7] p-6 sm:p-10 md:grid-cols-[220px_1fr]">
        <div className="grid h-[140px] place-items-center rounded-[14px] bg-white p-6 md:h-[220px]">
          <img src={q.logo} alt="" className="max-h-full max-w-full object-contain" />
        </div>
        <div className="min-h-[220px] content-center">
          <blockquote className="text-[clamp(18px,2.2vw,28px)] font-light leading-[1.35]">“{q.quote}”</blockquote>
          <figcaption className="mt-5 text-[15px]"><b>{q.name}</b>, <span className="text-[#555]">{q.company}</span></figcaption>
        </div>
      </figure>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {testimonials.map((v, i) => (
          <button
            key={v.name + v.company}
            type="button"
            onClick={() => setAt(i)}
            aria-label={`${v.name}, ${v.company}`}
            aria-current={i === at}
            className={`grid h-[64px] w-[96px] shrink-0 place-items-center rounded-[12px] border bg-white p-2 transition-all ${i === at ? "border-black" : "border-[#e6e6e6] opacity-45 hover:opacity-100"}`}
          >
            <img src={v.logo} alt="" className="max-h-full max-w-full object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}

const stag = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function WhyChoose() {
  const c = useLanding();
  const { testimonials, partners, pillars, trust, whyTabs, results, different, industries } = c;
  const logoGrid = partners.slice(0, 6);
  const [tab, setTab] = useState(0);
  const [t, setT] = useState(0);
  const q = testimonials[t];
  const next = () => setT((t + 1) % testimonials.length);
  const prev = () => setT((t - 1 + testimonials.length) % testimonials.length);
  return (
    <section id="WhyChoose" className="bg-[#faf8f6] py-[80px]">
      <div className="ism-wrap">
        <div className="text-center"><Title>{c.whyTitle}</Title></div>
        <div role="tablist" className="mt-10 flex flex-wrap gap-3 rounded-[10px] bg-[#e6e6e6] p-[10px]">
          {whyTabs.map((n, i) => (
            <button
              key={n}
              role="tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
              className={`h-[38px] flex-1 whitespace-nowrap rounded-full border px-4 text-[15px] transition-all duration-200 active:scale-[0.97] ${
                i === tab ? "border-black bg-black text-white" : "border-[#cfcfcf] bg-[#ececec] hover:border-black/40 hover:bg-white"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="mt-[10px] min-h-[420px] rounded-[10px] bg-white p-10">
        <div key={tab} className="wc-panel">
          <h3 className="wc-item text-[36px] font-normal leading-none" style={stag(0)}>{whyTabs[tab]}</h3>
          {tab === 0 && (
            <>
              <p className="wc-item mt-4 max-w-[560px] text-[13px] font-light leading-[1.6]" style={stag(1)}>
                {trust}
              </p>
              {c.page === "web-app" ? <Spotlight /> : (
              <div className="mt-8 grid gap-5 lg:grid-cols-[270px_1fr]">
                <div className="wc-item wc-card relative h-[365px] rounded-[10px] border border-[#e6e6e6] bg-white p-5" style={stag(2)}>
                  <div className="flex items-start justify-between">
                    <span className="text-[64px] font-black leading-[0.8]">”</span>
                    <span className="flex gap-3">
                      <button aria-label="Previous testimonial" onClick={prev} className="grid h-[30px] w-[42px] place-items-center rounded-full bg-[#e6e6e6] transition-all duration-200 hover:bg-[#d6d6d6] active:scale-90">←</button>
                      <button aria-label="Next testimonial" onClick={next} className="grid h-[30px] w-[42px] place-items-center rounded-full bg-[#e6e6e6] transition-all duration-200 hover:bg-[#d6d6d6] active:scale-90">→</button>
                    </span>
                  </div>
                  <p key={t} className="wc-fade mt-4 h-[196px] overflow-hidden text-[12px] font-light leading-[1.5]">“{q.quote}”</p>
                  <div key={`a${t}`} className="wc-fade absolute bottom-4 left-5 flex items-center gap-3 text-[13px] leading-tight">
                    <img src={q.logo} alt="" className="h-9 w-9 rounded-full bg-[#eee] object-contain" />
                    <span>{q.name}<br /><span className="text-[#555]">{q.company}</span></span>
                  </div>
                </div>
                <div className="wc-item grid h-[365px] grid-cols-2 overflow-hidden rounded-[10px] border border-[#e6e6e6]" style={stag(3)}>
                  {logoGrid.map((l, i) => (
                    <div key={l} className={`grid place-items-center border-[#e6e6e6] p-6 ${i % 2 === 0 ? "border-r" : ""} ${i < 4 ? "border-b" : ""}`}>
                      <img src={I(l)} alt="" className="max-h-[70px] max-w-[110px] object-contain opacity-80 transition-all duration-300 hover:scale-105 hover:opacity-100" />
                    </div>
                  ))}
                </div>
              </div>
              )}
            </>
          )}
          {tab === 1 && (
            <>
              <p className="wc-item mt-4 max-w-[560px] text-[13px] font-light leading-[1.6]" style={stag(1)}>
                {c.resultsNote}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {results.map(([n, h, p], k) => (
                  <div key={h} className="wc-item wc-card rounded-xl bg-[#f3f4f7] p-6" style={stag(2 + k)}>
                    <b className="block text-[56px] font-medium leading-none"><Num text={n} delay={0.2 + k * 0.08} /></b>
                    <p className="mt-3 text-[18px] font-bold">{h}</p>
                    <p className="mt-1 text-[13px] font-light">{p}</p>
                  </div>
                ))}
              </div>
            </>
          )}
          {tab === 2 && (
            <>
              <p className="wc-item mt-4 max-w-[560px] text-[13px] font-light leading-[1.6]" style={stag(1)}>
                {c.pillarsNote}
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {pillars.map(([h, items], k) => (
                  <div key={h} className="wc-item wc-card rounded-xl bg-[#f3f4f7] p-6" style={stag(2 + k)}>
                    <h4 className="text-[22px] font-bold">{h}</h4>
                    <ul className="mt-3 space-y-2 text-[14px] font-light">
                      {items.map((i, j) => <li key={i} className="wc-item" style={stag(4 + k + j)}>{i}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
          {tab === 3 && (
            <>
              <p className="wc-item mt-4 max-w-[560px] text-[13px] font-light leading-[1.6]" style={stag(1)}>
                {c.differentNote}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {different.map(([h, p], k) => (
                  <div key={h} className="wc-item wc-card rounded-xl bg-[#f3f4f7] p-5" style={stag(2 + k)}>
                    <b className="text-[17px]">{h}</b>
                    <p className="mt-1 text-[13px] font-light">{p}</p>
                  </div>
                ))}
              </div>
            </>
          )}
          {tab === 4 && (
            <>
              <p className="wc-item mt-4 max-w-[560px] text-[13px] font-light leading-[1.6]" style={stag(1)}>
                {c.industriesNote}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {industries.map((n, k) => (
                  <div key={n} className="wc-item wc-card rounded-xl bg-[#f3f4f7] p-6 text-center text-[15px]" style={stag(2 + k * 0.6)}>{n}</div>
                ))}
              </div>
            </>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}

export function Advantage() {
  const { advantages, advantageTitle } = useLanding();
  return (
    <section id="Advantage" className="bg-[#faf8f6] pb-[80px]">
      <div className="ism-wrap">
        <Title>{advantageTitle}</Title>
        <div className="mt-10 grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(([n, h, p, art]) => (
            <SpotlightCard
              key={h}
              theme="light"
              spotlightColor="#7c828d"
              intensity={1}
              spotlightSize={280}
              softness={0.75}
              borderGlow={1}
              proximity={120}
              smoothing={0.3}
              style={{ "--spotlight-card-surface": "#f4f5f8" } as React.CSSProperties}
              className={`min-h-[190px] rounded-[14px] p-[20px] ${cardArt.box}`}
            >
              <CardArt index={art} />
              {n && <b className="block text-[48px] font-medium leading-none">{n}</b>}
              <h3 className="mt-3 text-[18px] font-bold leading-[1.1]">{h}</h3>
              <p className="mt-2 text-[14px] font-light leading-[1.4]">{p}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
