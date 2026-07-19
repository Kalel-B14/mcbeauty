"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { at: 0.08, text: "Ongles mains & pieds", sub: "Semi-permanent · Gainage · Pose américaine" },
  { at: 0.28, text: "Nail art sur mesure", sub: "French, baby-boomer, motifs créatifs" },
  { at: 0.48, text: "Regard sublimé", sub: "Cil à cil · Volume mixte · Volume russe" },
  { at: 0.68, text: "Réhaussement de cils", sub: "Courbe naturelle, tenue 3 à 4 semaines" },
  { at: 0.86, text: "Maquillage événement", sub: "Mariée · Invitée · Essai offert" },
] as const;

/** Hauteur sticky header (bandeau + nav + menu) */
const HEADER_OFFSET = 148;

export function ScrollVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const chaptersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const video = videoRef.current;
    const chaptersEl = chaptersRef.current;
    if (!section || !pin || !video || !chaptersEl) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = Array.from(chaptersEl.querySelectorAll<HTMLElement>("[data-chapter]"));

    let seeking = false;
    let targetTime = 0;
    let rafId = 0;

    const applySeek = () => {
      rafId = 0;
      if (!video || seeking) return;
      if (Math.abs(video.currentTime - targetTime) < 0.02) return;
      seeking = true;
      try {
        video.currentTime = targetTime;
      } catch {
        seeking = false;
      }
    };

    const onSeeked = () => {
      seeking = false;
      if (Math.abs(video.currentTime - targetTime) > 0.04) {
        if (!rafId) rafId = requestAnimationFrame(applySeek);
      }
    };

    video.addEventListener("seeked", onSeeked);

    const setup = () => {
      const duration = video.duration;
      if (!duration || Number.isNaN(duration)) return () => undefined;

      if (reduceMotion) {
        video.currentTime = duration * 0.5;
        gsap.set(words, { opacity: 0, y: 16 });
        gsap.set(words[words.length - 1], { opacity: 1, y: 0 });
        return () => undefined;
      }

      video.pause();
      video.currentTime = 0;

      // Prefetch buffer for smoother seeks
      void video.play().then(() => {
        video.pause();
        video.currentTime = 0;
      }).catch(() => undefined);

      const ctx = gsap.context(() => {
        gsap.set(words, { opacity: 0, y: 24 });

        const isMobile = window.matchMedia("(max-width: 768px)").matches;
        const scrollLength = isMobile ? "280%" : "360%";

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            // Pin sous le header sticky pour ne pas croquer le titre
            start: `top ${HEADER_OFFSET}px`,
            end: `+=${scrollLength}`,
            pin: pin,
            scrub: isMobile ? 0.35 : 0.45,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        const proxy = { time: 0 };
        tl.to(
          proxy,
          {
            time: duration,
            ease: "none",
            duration: 1,
            onUpdate: () => {
              targetTime = proxy.time;
              if (!rafId) rafId = requestAnimationFrame(applySeek);
            },
          },
          0,
        );

        CHAPTERS.forEach((chapter, i) => {
          const el = words[i];
          if (!el) return;
          const start = chapter.at;
          const peak = Math.min(start + 0.07, 0.95);
          const fadeOut = Math.min(start + 0.17, 0.98);

          tl.fromTo(
            el,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: peak - start, ease: "power1.out" },
            start,
          ).to(
            el,
            { opacity: 0, y: -12, duration: fadeOut - peak, ease: "power1.in" },
            peak + 0.02,
          );
        });
      }, section);

      return () => ctx.revert();
    };

    let cleanup: (() => void) | undefined;

    const onReady = () => {
      cleanup?.();
      cleanup = setup();
      ScrollTrigger.refresh();
    };

    if (video.readyState >= 1) onReady();
    else video.addEventListener("loadedmetadata", onReady);

    return () => {
      video.removeEventListener("loadedmetadata", onReady);
      video.removeEventListener("seeked", onSeeked);
      if (rafId) cancelAnimationFrame(rafId);
      cleanup?.();
    };
  }, []);

  return (
    <section
      id="visite"
      ref={sectionRef}
      className="relative bg-espresso"
      aria-label="Expérience vidéo — prestations mc Beauty"
    >
      <div
        ref={pinRef}
        className="relative h-[calc(100svh-9.25rem)] w-full overflow-hidden sm:h-[calc(100svh-9.5rem)]"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full scale-[1.08] object-cover object-center"
          src="/videos/nails-manicure-scrub.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden
        />

        <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/20 to-espresso/35" />

        <div className="absolute inset-x-0 top-0 z-20 px-4 pt-8 sm:px-6 sm:pt-10">
          <p className="text-center text-[11px] font-medium uppercase tracking-[0.28em] text-neon-soft/90">
            L&apos;expérience
          </p>
          <h2 className="mt-2 text-center font-display text-3xl text-white sm:text-4xl md:text-5xl">
            Le geste, en détail
          </h2>
        </div>

        <div
          ref={chaptersRef}
          className="absolute inset-0 z-30 flex items-center justify-center px-6"
        >
          {CHAPTERS.map((chapter) => (
            <div
              key={chapter.text}
              data-chapter
              className="absolute max-w-xl text-center will-change-transform"
            >
              <p className="font-display text-3xl text-white sm:text-4xl md:text-5xl">
                {chapter.text}
              </p>
              <p className="mt-3 text-sm text-white/70 sm:text-base">{chapter.sub}</p>
            </div>
          ))}
        </div>

        <p className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-[10px] uppercase tracking-[0.28em] text-white/45">
          Scroll pour continuer
        </p>
      </div>
    </section>
  );
}
