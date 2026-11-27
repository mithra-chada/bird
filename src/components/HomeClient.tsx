"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, Download, Volume2, VolumeX, X } from "lucide-react";
import {
  BIOMES,
  COLLAGE_IMAGES,
  CORE_INITIATIVES,
  FEATURED_ARTICLE,
  FOUNDER_QUOTES,
  HOME_MEDIA_RESOURCES,
  MILESTONES,
  MISSION_PILLARS,
  SANCTUARY_CENTERS,
  SITE_ASSETS,
  type CenterSlide,
} from "@/data/vantara";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AccordionSliderSection } from "@/components/AccordionSliderSection";
import { CookieBanner } from "@/components/CookieBanner";
import { SplitBlurText } from "@/components/SplitBlurText";

gsap.registerPlugin(ScrollTrigger);

const COLLAGE_COLUMNS = [
  [
    { src: COLLAGE_IMAGES[0], ratio: "aspect-[4/3.4]" },
    { src: COLLAGE_IMAGES[1], ratio: "aspect-[4/2.2]" },
  ],
  [
    { src: COLLAGE_IMAGES[2], ratio: "aspect-[4/3.4]" },
    { src: COLLAGE_IMAGES[3], ratio: "aspect-[4/3.0]" },
  ],
  [
    { src: COLLAGE_IMAGES[4], ratio: "aspect-[4/4.2]" },
    { src: COLLAGE_IMAGES[5], ratio: "aspect-[4/4.6]" },
  ],
  [
    { src: COLLAGE_IMAGES[6], ratio: "aspect-[4/4.0]" },
    { src: COLLAGE_IMAGES[7], ratio: "aspect-[4/2.9]" },
  ],
  [
    { src: COLLAGE_IMAGES[8], ratio: "aspect-[4/4.3]" },
    { src: COLLAGE_IMAGES[9], ratio: "aspect-[4/4.0]" },
    { src: COLLAGE_IMAGES[10], ratio: "aspect-[4/2.2]" },
  ],
];

export function HomeClient() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const [muted, setMuted] = useState(true);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const activeQuote = FOUNDER_QUOTES[quoteIdx] ?? FOUNDER_QUOTES[0];

  const [areaOpen, setAreaOpen] = useState(false);
  const [acresDisplay, setAcresDisplay] = useState(3500);

  const [centerTab, setCenterTab] = useState<"RKTEWT" | "GZRRC">("RKTEWT");
  const [centerSlideIdx, setCenterSlideIdx] = useState(0);
  const [modalSlide, setModalSlide] = useState<CenterSlide | null>(null);

  const [milestoneIdx, setMilestoneIdx] = useState(0);
  const milestoneTrackRef = useRef<HTMLDivElement | null>(null);

  const [biomeIdx, setBiomeIdx] = useState(0);
  const [biomeVideoOpen, setBiomeVideoOpen] = useState(false);
  const activeBiome = BIOMES[biomeIdx] ?? BIOMES[0];

  // Auto-advance founder quote carousel every 7s matching Vantara's slider bar
  useEffect(() => {
    const id = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % FOUNDER_QUOTES.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  // GSAP ScrollTrigger choreography (hero scrub, parallax media, 5-column collage scrub, counter, staggered cards)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hero subtle zoom + copy lift on scroll
      gsap.to(".hero-parallax-media", {
        scale: 1.09,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero-video",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-parallax-content", {
        y: -48,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero-video",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 2. Parrot frame parallax inside Where Healing Begins
      gsap.fromTo(
        ".about-parrot-frame",
        { y: 36, scale: 0.96 },
        {
          y: -36,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: "#section-about",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // 3. 3,500+ Acres count-up when #section-about enters
      const counter = { val: 1200 };
      gsap.to(counter, {
        val: 3500,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".acres-counter",
          start: "top 88%",
          once: true,
        },
        onUpdate: () => setAcresDisplay(Math.round(counter.val)),
      });

      // 4. Staggered milestone & resource entrance
      gsap.fromTo(
        ".milestone-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#milestones",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 5. Vantara 5-column scattered collage vertical parallax + 1.1 -> 1.0 image settle
      const speeds = [-75, 55, -95, 65, -55];
      gsap.utils.toArray<HTMLElement>(".collage-col").forEach((col, i) => {
        const offset = speeds[i % speeds.length];
        gsap.fromTo(
          col,
          { y: -offset },
          {
            y: offset,
            ease: "none",
            scrollTrigger: {
              trigger: "#section-collage",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.fromTo(
        ".collage-img",
        { scale: 1.1 },
        {
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: "#section-collage",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // 6. Get in Touch CTA image subtle parallax
      gsap.fromTo(
        ".cta-bg-parallax",
        { y: -32, scale: 1.08 },
        {
          y: 32,
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: "#section-cta",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  function toggleAudio() {
    const next = !muted;
    setMuted(next);
    if (heroVideoRef.current) {
      heroVideoRef.current.muted = next;
    }
  }

  function scrollMilestone(delta: number) {
    const next = Math.max(0, Math.min(MILESTONES.length - 1, milestoneIdx + delta));
    setMilestoneIdx(next);
    if (milestoneTrackRef.current) {
      const cardW = 390;
      milestoneTrackRef.current.scrollTo({ left: next * cardW, behavior: "smooth" });
    }
  }

  const centerData = SANCTUARY_CENTERS[centerTab];

  return (
    <div ref={rootRef} className="min-h-screen bg-[#FBF8F2] text-[#1E1916]">
      <Navbar muted={muted} onToggleAudio={toggleAudio} />

      {/* 1. Fullscreen Hero Video + SplitBlur H1 */}
      <section
        id="hero-video"
        className="relative flex h-screen min-h-[700px] w-full items-end overflow-hidden bg-[#0B2B22]"
      >
        <video
          ref={heroVideoRef}
          autoPlay
          loop
          muted={muted}
          playsInline
          poster={SITE_ASSETS.heroPoster}
          className="hero-parallax-media absolute inset-0 h-full w-full object-cover"
        >
          <source src={SITE_ASSETS.heroVideo} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25"
        />

        <div className="hero-parallax-content relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-6 pb-14 md:px-14 md:pb-16">
          <div className="max-w-[780px]">
            <SplitBlurText
              as="h1"
              text="Advancing the Frontier of Rescue, Rehabilitation, and Conservation"
              mode="word"
              baseDelayMs={180}
              staggerMs={75}
              immediate
              className="font-display text-[38px] leading-[1.0] tracking-[-0.042em] text-[#FBF8F2] sm:text-[48px] md:text-[58px]"
            />
            <Link
              href="/en/resources"
              className="btn-tactile mt-7 inline-flex h-11 items-center justify-center rounded-full bg-white px-7 text-[15px] font-medium text-[#1E1916] shadow-sm hover:bg-[#EAE0D0]"
            >
              Learn More
            </Link>
          </div>

          <button
            type="button"
            onClick={toggleAudio}
            aria-label={muted ? "Unmute hero video" : "Mute hero video"}
            className="btn-tactile hidden h-11 w-11 items-center justify-center rounded-full bg-[#1E1916]/60 text-[#FBF8F2] backdrop-blur-md hover:bg-[#1E1916]/85 md:flex"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </section>

      {/* 2. Core Initiatives Accordion + Photo */}
      <AccordionSliderSection id="section-accordion-slider" heading="Core Initiatives" items={CORE_INITIATIVES} />

      {/* 3. Founders Quotes Testimonial Split */}
      <section id="section-quote" className="relative overflow-hidden bg-[#EAE0D0]">
        <div className="relative mx-auto grid min-h-[680px] max-w-[1440px] items-center lg:grid-cols-12">
          {/* Portrait image backdrop with crossfade */}
          <div className="relative h-[460px] w-full overflow-hidden lg:order-2 lg:col-span-7 lg:h-[740px]">
            {FOUNDER_QUOTES.map((q, idx) => (
              <img
                key={q.id}
                src={q.image}
                alt={q.name}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                  idx === quoteIdx
                    ? "scale-100 opacity-100 blur-0"
                    : "pointer-events-none scale-[1.03] opacity-0 blur-[4px]"
                }`}
              />
            ))}
          </div>

          {/* Floating Quote Card */}
          <div className="relative z-10 px-6 py-10 lg:order-1 lg:col-span-5 lg:py-16 lg:pl-14">
            <div key={activeQuote.id} className="rounded-2xl bg-[#FAF6EE] p-8 shadow-sm transition-all duration-500 md:p-11">
              <div aria-hidden="true" className="font-display text-6xl leading-none text-[#DDD0BC]">
                &ldquo;
              </div>
              <p className="mt-4 text-[17px] leading-[1.6] text-[#171311]">
                {activeQuote.quote}
              </p>
              <div className="mt-7 border-t border-[#1E1916]/10 pt-5">
                <p className="text-[11px] font-semibold tracking-widest text-[#70665E]">
                  {activeQuote.role}
                </p>
                <SplitBlurText
                  as="p"
                  text={activeQuote.name}
                  mode="char"
                  staggerMs={16}
                  immediate
                  className="mt-1 font-display text-2xl text-[#1E1916]"
                />
              </div>
            </div>

            {/* Animated Slider Progress Bars */}
            <div className="mt-6 flex items-center gap-2.5">
              {FOUNDER_QUOTES.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuoteIdx(idx)}
                  aria-label={`Read quote from ${q.name}`}
                  className="btn-tactile relative h-2 w-12 overflow-hidden rounded-full bg-[#1E1916]/20"
                >
                  {idx === quoteIdx && (
                    <span key={`${q.id}-bar`} className="quote-progress-active block h-full w-full bg-[#1E1916]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Where Healing Begins (#0B2B22 Deep Forest + 3,500+ Acres) */}
      <section id="section-about" className="overflow-hidden bg-[#0B2B22] px-6 py-20 text-[#FBF8F2] md:px-14 md:py-28">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="about-parrot-frame relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#071F18]">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster={SITE_ASSETS.parrotPoster}
                className="h-full w-full object-cover"
              >
                <source src={SITE_ASSETS.parrotVideo} type="video/mp4" />
              </video>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <SplitBlurText
              as="h2"
              text="Where Healing Begins"
              mode="char"
              staggerMs={26}
              className="font-display text-[42px] leading-[1.02] text-[#FBF8F2] md:text-[56px]"
            />
            <p className="mt-6 max-w-xl text-[16px] leading-[1.65] text-[#CFDAD5]">
              Amid the tranquil landscapes of Jamnagar, India, Vantara shelters wild animals representing various
              species. Each one arrives with a story of struggle and survival. Through compassionate rescue, expert
              care, and nurturing support, we help them rediscover trust, safety, and the freedom they deserve.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/en/about-us"
                className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-6 text-sm font-medium text-[#FBF8F2] hover:bg-white/10"
              >
                About Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="acres-counter mt-14 border-t border-white/15 pt-8">
              <p className="text-[11px] font-semibold tracking-widest text-[#A2B6AD]">
                EXPANDING ACROSS ACRES OF
              </p>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                <span className="font-display text-5xl tabular-nums text-[#FBF8F2] md:text-6xl">
                  {acresDisplay.toLocaleString("en-US")}+
                </span>
                <button
                  type="button"
                  onClick={() => setAreaOpen((v) => !v)}
                  className="btn-tactile rounded-full border border-white/25 px-5 py-2 text-xs font-medium uppercase tracking-wider text-[#FBF8F2] hover:bg-white/10"
                >
                  {areaOpen ? "Hide Area" : "See Area"}
                </button>
              </div>
              {areaOpen && (
                <div className="mt-5 grid gap-4 rounded-2xl border border-white/15 bg-[#061E17] p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-[#D8C8B0]">RKTEWT Sanctuary</p>
                    <p className="mt-1 text-sm text-[#CFDAD5]">
                      998 acres of dedicated elephant forests, hydrotherapy pools, and multispecialty veterinary hospital.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#D8C8B0]">GZRRC Rescue Habitats</p>
                    <p className="mt-1 text-sm text-[#CFDAD5]">
                      Over 2,500+ acres of naturalistic biomes, Asia&apos;s largest wildlife hospital, and conservation breeding habitats.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. RKTEWT / GZRRC Interactive Programs Slider */}
      <section className="bg-[#FBF8F2] px-6 py-20 md:px-14 md:py-28">
        <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2">
                {(["RKTEWT", "GZRRC"] as const).map((tab) => {
                  const active = centerTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        setCenterTab(tab);
                        setCenterSlideIdx(0);
                      }}
                      className={`btn-tactile rounded-full px-5 py-2 text-xs font-semibold tracking-wider transition-colors ${
                        active
                          ? "bg-[#1E1916] text-[#FBF8F2]"
                          : "border border-[#1E1916]/20 bg-transparent text-[#1E1916] hover:bg-[#EFE6D7]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <SplitBlurText
                key={centerTab}
                as="h2"
                text={centerData.heading}
                mode="char"
                staggerMs={22}
                immediate
                className="mt-7 font-display text-[40px] leading-[1.04] text-[#1E1916] md:text-[52px]"
              />
              <p className="mt-5 text-[15px] leading-[1.65] text-[#2F2924]">
                {centerData.summary}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous care program"
                disabled={centerSlideIdx === 0}
                onClick={() => setCenterSlideIdx((i) => Math.max(0, i - 1))}
                className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-[#1E1916]/25 text-[#1E1916] disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-medium text-[#1E1916]">
                {centerSlideIdx + 1}/{centerData.slides.length}
              </span>
              <button
                type="button"
                aria-label="Next care program"
                disabled={centerSlideIdx >= centerData.slides.length - 1}
                onClick={() => setCenterSlideIdx((i) => Math.min(centerData.slides.length - 1, i + 1))}
                className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-[#1E1916]/25 text-[#1E1916] disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {centerData.slides.slice(centerSlideIdx, centerSlideIdx + 2).map((slide) => (
              <article
                key={slide.title}
                className="group flex flex-col overflow-hidden rounded-2xl bg-[#E4D6C1] p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#D6C5AE]">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-3 pt-5">
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-[#1E1916]">{slide.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#2F2924]">{slide.description}</p>
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setModalSlide(slide)}
                      className="btn-tactile rounded-full border border-[#1E1916]/35 px-4 py-1.5 text-xs font-medium text-[#1E1916] hover:bg-[#1E1916] hover:text-[#FBF8F2]"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Journey of Growth (12 Milestones Horizontal Rail) */}
      <section id="milestones" className="bg-[#FBF8F2] px-6 py-20 md:px-14 md:py-24">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SplitBlurText
              as="h2"
              text="Journey of Growth"
              mode="char"
              staggerMs={24}
              className="font-display text-[40px] leading-[1.02] text-[#1E1916] md:text-[56px]"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous milestone"
                disabled={milestoneIdx === 0}
                onClick={() => scrollMilestone(-1)}
                className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-[#1E1916]/25 text-[#1E1916] disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-medium text-[#1E1916]">
                {milestoneIdx + 1}/{MILESTONES.length}
              </span>
              <button
                type="button"
                aria-label="Next milestone"
                disabled={milestoneIdx >= MILESTONES.length - 1}
                onClick={() => scrollMilestone(1)}
                className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-[#1E1916]/25 text-[#1E1916] disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={milestoneTrackRef}
            className="no-scrollbar mt-10 flex gap-5 overflow-x-auto pb-4"
          >
            {MILESTONES.map((m) => (
              <article
                key={m.title}
                className="milestone-card group flex w-[320px] shrink-0 flex-col overflow-hidden rounded-2xl bg-[#0B2B22] text-[#FBF8F2] sm:w-[360px]"
              >
                <div className="h-[260px] w-full overflow-hidden bg-[#061E17]">
                  <img
                    src={m.image}
                    alt={m.alt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest text-[#C7B28E]">{m.title}</p>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#E7EFEA]">{m.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Mission Pillars Accordion + Photo */}
      <AccordionSliderSection heading="Mission" items={MISSION_PILLARS} />

      {/* 8. 360° Biome Experience Section */}
      <section className="relative overflow-hidden bg-[#0B2B22] text-[#FBF8F2]">
        <div className="relative mx-auto flex min-h-[640px] max-w-[1440px] flex-col justify-between px-6 py-16 md:min-h-[760px] md:px-14 md:py-20">
          {BIOMES.map((biome, idx) => (
            <img
              key={biome.id}
              src={biome.image}
              alt={biome.name}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                idx === biomeIdx ? "scale-100 opacity-55 blur-0" : "pointer-events-none scale-105 opacity-0 blur-[4px]"
              }`}
            />
          ))}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2B22] via-[#0B2B22]/35 to-[#0B2B22]/60"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2.5">
              {BIOMES.map((biome, idx) => (
                <button
                  key={biome.id}
                  type="button"
                  onClick={() => setBiomeIdx(idx)}
                  className={`btn-tactile rounded-full px-5 py-2 text-xs font-semibold tracking-wide backdrop-blur-md transition-colors ${
                    idx === biomeIdx
                      ? "bg-[#FBF8F2] text-[#1E1916]"
                      : "border border-white/25 bg-[#1E1916]/45 text-[#FBF8F2] hover:bg-white/15"
                  }`}
                >
                  {biome.name}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {activeBiome.hotspots.map((spot) => (
                <span
                  key={spot}
                  className="rounded-full border border-white/20 bg-black/35 px-3.5 py-1 text-xs text-[#E4D6C1] backdrop-blur-sm"
                >
                  {spot}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-28 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SplitBlurText
                key={activeBiome.id}
                as="h2"
                text={activeBiome.name}
                mode="char"
                staggerMs={20}
                immediate
                className="font-display text-[44px] leading-[1.0] text-[#FBF8F2] md:text-[60px]"
              />
              <p className="mt-3 text-sm text-[#D8C8B0]">{activeBiome.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => setBiomeVideoOpen(true)}
              className="btn-tactile flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#D8C8B0]/60 bg-[#0B2B22]/85 text-[#FBF8F2] shadow-xl backdrop-blur-md hover:scale-105"
            >
              <Compass className="h-5 w-5 text-[#D8C8B0]" />
              <span className="mt-1 text-xs font-semibold tracking-widest">360&deg;</span>
            </button>
          </div>
        </div>
      </section>

      {/* 9. Staggered 5-Column Parallax Wildlife Collage (matches live .section-collage-module) */}
      <section id="section-collage" className="overflow-hidden bg-[#FBF8F2] py-20 md:py-32">
        <div className="-mx-4 grid grid-cols-3 gap-2 md:-mx-12 md:grid-cols-4 lg:-mx-48 lg:grid-cols-5">
          {COLLAGE_COLUMNS.map((col, colIdx) => (
            <div key={colIdx} className="collage-col flex flex-col justify-center gap-2">
              {col.map((item, itemIdx) => (
                <div key={item.src} className={`overflow-hidden rounded-[6px] bg-[#EAE0D0] ${item.ratio}`}>
                  <img
                    src={item.src}
                    alt={`Vantara Sanctuary Wildlife ${colIdx + 1}-${itemIdx + 1}`}
                    className="collage-img h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 10. Resource Hub */}
      <section id="section-resources" className="bg-[#FAF7F1] px-6 py-20 md:px-14 md:py-28">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1916]/12 pb-8">
            <SplitBlurText
              as="h2"
              text="Resource Hub"
              mode="char"
              staggerMs={24}
              className="font-display text-[42px] leading-none text-[#1E1916] md:text-[56px]"
            />
            <Link
              href="/en/resources"
              className="btn-tactile inline-flex h-10 items-center rounded-full border border-[#1E1916]/25 px-6 text-sm font-medium text-[#1E1916] hover:bg-[#1E1916] hover:text-[#FBF8F2]"
            >
              View all
            </Link>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="divide-y divide-[#1E1916]/12 lg:col-span-6">
              {HOME_MEDIA_RESOURCES.map((item) => (
                <article key={item.id} className="flex items-start justify-between gap-5 py-6 first:pt-0">
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="hidden h-20 w-28 shrink-0 rounded-lg object-cover sm:block"
                    />
                    <div>
                      <p className="text-[11px] font-semibold tracking-widest text-[#70665E]">
                        {item.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl leading-snug text-[#1E1916]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5E554D]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`Read ${item.title}`}
                    className="btn-tactile flex h-10 w-12 shrink-0 items-center justify-center rounded-full border border-[#1E1916]/25 text-[#1E1916] hover:bg-[#1E1916] hover:text-[#FBF8F2]"
                  >
                    <Download className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>

            <div className="lg:col-span-6">
              <article className="overflow-hidden rounded-2xl bg-[#F2ECE0] p-6 md:p-8">
                <div className="grid gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <p className="text-[11px] font-semibold tracking-widest text-[#70665E]">
                      {FEATURED_ARTICLE.category}
                    </p>
                    <div className="mt-4 overflow-hidden rounded-xl">
                      <img
                        src={FEATURED_ARTICLE.image}
                        alt={FEATURED_ARTICLE.title}
                        className="aspect-[4/3.4] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col justify-between sm:col-span-8">
                    <div>
                      <h3 className="font-display text-2xl leading-snug text-[#1E1916] md:text-3xl">
                        {FEATURED_ARTICLE.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-[#2F2924]">
                        {FEATURED_ARTICLE.summary}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Link
                        href={FEATURED_ARTICLE.href}
                        className="btn-tactile inline-flex h-10 items-center gap-2 rounded-full border border-[#1E1916]/30 px-5 text-sm font-medium text-[#1E1916] hover:bg-[#1E1916] hover:text-[#FBF8F2]"
                      >
                        View Article <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Get in Touch CTA Band */}
      <section
        id="section-cta"
        className="relative flex min-h-[580px] items-center overflow-hidden bg-[#0B2B22] px-6 py-20 md:min-h-[680px] md:px-14"
      >
        <img
          src={SITE_ASSETS.ctaBg}
          alt="Vantara Wildlife Care"
          className="cta-bg-parallax absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B2B22]/90 via-[#0B2B22]/45 to-transparent"
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1360px] flex-col justify-between gap-24">
          <SplitBlurText
            as="h2"
            text="Get in Touch."
            mode="char"
            staggerMs={28}
            className="font-display text-[46px] leading-none text-[#FBF8F2] md:text-[64px]"
          />

          <div className="max-w-[440px] rounded-2xl bg-[#FAF6EE] p-7 text-[#1E1916] shadow-xl md:p-8">
            <p className="text-[15px] leading-relaxed text-[#2F2924]">
              Have a question, idea, or wish to help animals in need? Get in touch and be part of our mission &mdash;
              because every life matters.
            </p>
            <div className="mt-6 flex justify-end">
              <Link
                href="/en/contact-us"
                className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full bg-[#1E1916] px-6 text-sm font-medium text-[#FBF8F2] hover:bg-[#342C27]"
              >
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <CookieBanner />

      {/* Read More Modal for RKTEWT / GZRRC */}
      {modalSlide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setModalSlide(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-[#FBF8F2] text-[#1E1916] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#EAE0D0]">
              <img src={modalSlide.image} alt={modalSlide.alt} className="h-full w-full object-cover" />
              <button
                type="button"
                aria-label="Close detail dialog"
                onClick={() => setModalSlide(null)}
                className="btn-tactile absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#1E1916]/75 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-7">
              <h3 className="font-display text-3xl text-[#1E1916]">{modalSlide.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#2F2924]">{modalSlide.fullDetail}</p>
            </div>
          </div>
        </div>
      )}

      {/* 360 Biome Experience Modal */}
      {biomeVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setBiomeVideoOpen(false)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0B2B22] text-[#FBF8F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
              <div>
                <h3 className="font-display text-2xl">{activeBiome.name}</h3>
                <p className="text-xs text-[#D8C8B0]">360&deg; Habitat Tour &mdash; {activeBiome.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setBiomeVideoOpen(false)}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-1.5 text-xs hover:bg-white/10"
              >
                Exit 360&deg; experience <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <video
                controls
                autoPlay
                loop
                muted
                playsInline
                poster={activeBiome.image}
                className="h-full w-full object-cover"
              >
                <source src={activeBiome.videoUrl} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
