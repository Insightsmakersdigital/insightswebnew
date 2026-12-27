"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { A, I, TEL, PHONES, BRAND } from "./data";
import { useLanding } from "./landing";
import CardArt from "./CardArt";
import HeroGrowth from "./HeroGrowth";
import OrbitHero from "./OrbitHero";
import cardArt from "./CardArt.module.css";

export function Header() {
  return (
    <header id="LandingHeader" className="absolute inset-x-0 top-0 z-30 h-[90px]">
      <div className="ism-wrap relative flex h-full items-center justify-between">
        <a href="#top" aria-label={BRAND}>
          <img src={I("logo.png")} alt={BRAND} className="h-[44px] w-auto brightness-0" />
        </a>
        <div className="flex items-center gap-3">
          <a
            href={TEL}
            data-loc="header"
            className="hidden h-[47px] items-center rounded-full border border-black/20 px-5 text-[13px] text-black sm:flex"
          >
            {PHONES[0].display}
          </a>
          <a
            href="#SheduleMeeting"
            className="flex h-[47px] items-center gap-3 rounded-full bg-black px-[21px] text-[13px] text-white"
          >
            Get Proposal
            <img src={A("hire-arrow.svg")} alt="" className="h-[14px] w-auto invert" />
          </a>
        </div>
      </div>
    </header>
  );
}

/** Counts up once after `delay` seconds. The server HTML already has the final number. */
function CountUp({ to, suffix = "", delay = 0 }: { to: number; suffix?: string; delay?: number }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    setV(0);
    const t0 = performance.now() + delay * 1000;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1000));
      setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, delay]);
  return <>{v}{suffix}</>;
}

/** One word at a time, sliding up. All words share a cell so nothing shifts. */
function Rotator({ words }: { words: readonly string[] }) {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAt((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words]);
  return (
    <p className="mt-3 flex items-center gap-3 text-[clamp(22px,3vw,40px)] leading-none">
      Get
      <span className="inline-grid overflow-hidden rounded-full bg-black px-5 py-2 text-white">
        {words.map((w, i) => (
          <span key={w} aria-hidden={i !== at} className={`col-start-1 row-start-1 text-center transition-transform duration-500 ${i === at ? "translate-y-0" : "translate-y-[180%]"}`}>
            {w}
          </span>
        ))}
      </span>
    </p>
  );
}

export function Hero() {
  const c = useLanding();
  const orbit = c.hero === "orbit";
  const rise = (d: number) => ({ animationDelay: `${d}s` }) as React.CSSProperties;
  return (
    <section id="LandingBanner" className="relative overflow-hidden bg-[#f5f7fb] text-black">
      <div className="ism-wrap pb-[60px] pt-[130px]">
        <p className="hero-rise flex items-center gap-1 text-[15px] text-black/60" style={rise(0.05)}>
          {c.eyebrow}
          <span className="dots"><i /><i /><i /></span>
        </p>

        <div className={orbit ? "grid items-center gap-x-10 gap-y-8 lg:grid-cols-[1.05fr_1fr]" : ""}>
        <div>
        <div className="relative">
          <h1 className={`hero-rise relative mt-5 font-normal leading-[1.05] tracking-[-0.035em] `} style={{ fontSize: orbit ? "clamp(34px, 5.2vw, 72px)" : "clamp(32px, 5.6vw, 80px)", ...rise(0.12) }}>
            {c.headline[0]} <span className="yw block">{c.headline[1]}</span>
          </h1>
          {!orbit && <HeroGrowth />}
          {orbit && <div className="hero-rise" style={rise(0.18)}><Rotator words={c.rotating} /></div>}
        </div>

        <div className={orbit ? "mt-7" : "mt-9 grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]"}>
          <div className="hero-rise" style={rise(0.25)}>
            <p className="max-w-[470px] text-[22px] leading-[1.35] text-black/70">
              {c.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#SheduleMeeting" className="hero-btn group flex h-[52px] items-center gap-3 rounded-full bg-black px-7 text-[15px] text-white">
                {c.cta}
                <img src={A("hire-arrow.svg")} alt="" className="h-[14px] w-auto invert transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a href={c.whatsapp} data-loc="hero" className="hero-btn flex h-[52px] items-center gap-2 rounded-full border border-[#cfd3da] bg-white px-6 text-[15px] text-black">
                <img src={A("whatsapp-icon.svg")} alt="" className="h-5 w-5" />
                WhatsApp us
              </a>
            </div>
            <div className="mt-7 flex items-center gap-4">
              <div className="flex">
                <img src={I("team/nived.webp")} alt="Nived A. Sumithran, CEO" className="h-[52px] w-[52px] rounded-full border-2 border-[#f5f7fb] object-cover object-top" />
                <img src={I("team/nuhman.webp")} alt="Nuhman Daris, CMO" className="-ml-3 h-[52px] w-[52px] rounded-full border-2 border-[#f5f7fb] object-cover object-top" />
              </div>
              <p className="text-[15px] leading-[1.3] text-black/70">
                {c.founderLine[0]}<strong className="font-medium text-black">{c.founderLine[1]}</strong>.<br />{c.founderLine[2]}
              </p>
            </div>
            <div className="mt-6 grid max-w-[480px] grid-cols-3 gap-3">
              {c.heroStats.map((st, i) => (
                <div key={st.label} className={`card p-3 ${cardArt.box}`}>
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                    <CardArt index={st.art} className="!mb-0 !h-[36px] !w-[36px] shrink-0" />
                    {st.to === undefined
                      ? <b className="block text-[15px] font-medium leading-[1.15]">{st.title}</b>
                      : <b className="block text-[32px] font-normal leading-none"><CountUp to={st.to} suffix={st.suffix} delay={0.7} /></b>}
                  </div>
                  <span className="mt-2 block text-[12px] leading-[1.3] text-black/60">{st.label}</span>
                </div>
              ))}
            </div>
          </div>

          {!orbit && <div className="hero-rise" style={rise(0.4)}>
            <div className="grid grid-cols-2 gap-4">
              {c.heroShots.map((p, i) => (
                <div key={p.src} className={`card hero-shot p-2 ${i % 2 ? "mt-6" : ""}`}>
                  <img src={I(p.src)} alt={p.label} className={`h-[140px] w-full rounded-[16px] ${p.fit}`} />
                  <p className="px-2 pb-1 pt-3 text-[13px] text-black/60">{p.label}</p>
                </div>
              ))}
            </div>
          </div>}
        </div>
        </div>
        {orbit && <div className="hero-rise" style={rise(0.4)}><OrbitHero /></div>}
        </div>
      </div>
    </section>
  );
}

export function Partners() {
  const { partners, partnersTitle } = useLanding();
  const row = [...partners, ...partners];
  return (
    <section id="Partners" className="overflow-hidden bg-[#f5f7fb] pb-[30px] pt-[0px] text-center">
      <p className="text-[28px] font-normal">{partnersTitle}</p>
      <span className="dots mt-3 !ml-0"><i /><i /><i /></span>
      <div className="mt-[40px]">
        <div className="marquee gap-[31px] pl-[88px]">
          {row.map((p, i) => (
            <div
              key={i}
              className="flex h-[88px] w-[158px] shrink-0 items-center justify-center rounded-[22px] border border-[#d9dde5] bg-white/60 p-4"
            >
              <img src={I(p)} alt="" className="max-h-full max-w-full rounded-lg object-contain" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyFails() {
  const { fails, failsTitle, failsLine } = useLanding();
  return (
    <section id="Holding" className="bg-[#f5f7fb] py-[40px]">
      <div className="ism-wrap">
        <div className="flex flex-wrap items-center gap-y-6 border-b border-[#d4d7dd] pb-[26px]">
          <h2 className="w-full text-[42px] font-normal leading-[54px] lg:w-[325px]">
            {failsTitle[0]} <br />
            {failsTitle[1]}
          </h2>
          <div className="grid flex-1 grid-cols-2 lg:grid-cols-4">
            {fails.map((f, i) => (
              <div key={f.n} className={`group relative px-5 pt-2 ${i ? "lg:border-l lg:border-[#cfd3da]" : ""}`}>
                <span className="block text-[60px] font-bold leading-[1] text-black/[0.06] transition-colors duration-[900ms] ease-out group-hover:text-[#ffcb02]">{f.n}</span>
                <p className="-mt-2 text-[18px]">
                  {f.a}
                  <span className="text-[#e0b500]">{f.b}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-[32px] text-center text-[28px]">
          {failsLine[0]}<span className="text-[#e0b500]">{failsLine[1]}</span>{failsLine[2]}
        </p>
      </div>
    </section>
  );
}
