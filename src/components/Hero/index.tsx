"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Slide = {
  title: string;
  tagline: string;
  img: string;
  ctaText?: string;
  ctaHref?: string;
};

const SLIDES: Slide[] = [
  {
    title: "From sketch to summit",
    tagline: "Design, build, and ship products with confidence.",
    img: "/images/hero/slide-1.png",
    ctaText: "View Services",
    ctaHref: "/services",
  },
  {
    title: "Web and Mobile that scale",
    tagline: "Fast UX, clean DX, and stable releases every time.",
    img: "/images/hero/slide-2.png",
    ctaText: "Get a Free Quote",
    ctaHref: "/contact",
  },
  {
    title: "Integrations and dashboards",
    tagline: "Connect systems, surface insights, and move faster.",
    img: "/images/hero/slide-3.png",
    ctaText: "See Work",
    ctaHref: "/#features",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const slidesIoRef = useRef<IntersectionObserver | null>(null);
  const [isHeroVisible, setHeroVisible] = useState(true);

  // Scroll to a slide (or just update index if hero not visible)
  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;

    const slides = Array.from(track.querySelectorAll<HTMLElement>("[data-slide]"));
    const next = (i + slides.length) % slides.length;

    if (!isHeroVisible) {
      setIndex(next); // don’t scroll when off-screen (prevents jump-to-top)
      return;
    }

    const target = slides[next];
    setIndex(next);
    target?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  // Observe the hero section visibility (viewport)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setHeroVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay: run when visible, pause when hidden or tab not active
  useEffect(() => {
    const start = () => {
      if (!autoplayRef.current && isHeroVisible && !document.hidden) {
        autoplayRef.current = setInterval(() => goTo(index + 1), 6500);
      }
    };
    const stop = () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
        autoplayRef.current = null;
      }
    };

    // start/stop based on current state
    if (isHeroVisible && !document.hidden) start();
    else stop();

    // pause when tab hidden, resume when visible
    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      document.removeEventListener("visibilitychange", onVis);
      stop();
    };
  }, [index, isHeroVisible]); // re-arm timer each slide or visibility change

  // Keep index in sync with the snapped slide (when hero is visible)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const slides = Array.from(track.querySelectorAll<HTMLElement>("[data-slide]"));
    slidesIoRef.current?.disconnect();

    slidesIoRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const i = Number((visible.target as HTMLElement).dataset.index);
        if (!Number.isNaN(i)) setIndex(i);
      },
      { root: track, threshold: [0.5, 0.75, 0.9] }
    );

    slides.forEach((el) => slidesIoRef.current?.observe(el));
    return () => slidesIoRef.current?.disconnect();
  }, []);

  // Tilt
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px, y: py });
  };
  const onLeave = () => setTilt({ x: 0, y: 0 });

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") goTo(index + 1);
    if (e.key === "ArrowLeft") goTo(index - 1);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Summetra interactive hero"
      className="relative z-10 overflow-hidden pt-[60px] md:pt-[100px] xl:pt-[120px] pb-6 md:pb-10"
    >
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_70%_0%,#0f1d3d_0%,#0a1224_60%)]" />

      {/* snap track */}
      <div
        ref={trackRef}
        className="relative w-full h-[72vh] min-h-[520px] max-h-[860px]
           snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth
           no-scrollbar overscroll-x-contain [-webkit-overflow-scrolling:touch]"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onKeyDown={onKeyDown}
        tabIndex={0}
        style={{ perspective: 1000 }}
      >

        <div className="flex w-full h-full">
          {SLIDES.map((s, i) => (
            <article
              key={i}
              data-slide
              data-index={i}
              className="relative shrink-0 w-full h-full snap-center"
              style={{
                transform: `rotateY(${tilt.x * 2}deg) rotateX(${tilt.y * -2}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <Image
                src={s.img}
                alt={s.title}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/35 md:bg-black/30" />
              <div className="absolute inset-x-4 md:inset-x-10 bottom-10 md:bottom-14 rounded-2xl border border-white/10 bg-white/10 backdrop-blur p-5 md:p-7 lg:p-9">
                <p className="mb-2 text-xs uppercase tracking-[0.25em] text-primary/80">Summetra</p>
                <h2 className="mb-3 text-2xl md:text-4xl lg:text-5xl font-extrabold text-white">
                  {s.title}
                </h2>
                <p className="max-w-2xl text-sm md:text-base text-white/80">{s.tagline}</p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {s.ctaHref && s.ctaText && (
                    <Link
                      href={s.ctaHref}
                      className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/85"
                    >
                      {s.ctaText}
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => goTo(i + 1)}
                    className="rounded-md bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15"
                  >
                    Next
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* dots */}
      <div className="mt-5 flex items-center justify-center gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-2.5 bg-white/30 hover:bg-white/50"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
