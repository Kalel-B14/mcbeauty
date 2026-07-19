"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_IMAGES, LINKS } from "@/lib/constants";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(() => {
    setActive((i) =>
      i === null ? null : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length,
    );
  }, []);
  const next = useCallback(() => {
    setActive((i) => (i === null ? null : (i + 1) % GALLERY_IMAGES.length));
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, prev, next]);

  return (
    <section id="galerie" className="relative px-4 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon">
              Réalisations
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink sm:mt-3 sm:text-5xl">
              Son univers en images
            </h2>
            <p className="mt-3 text-sm text-muted sm:mt-4 sm:text-base">
              Touchez une photo pour l&apos;agrandir — nail art, french, cils.
            </p>
          </div>
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-neon hover:text-neon-soft"
          >
            @mc_beauty62 →
          </a>
        </div>

        {/* Mobile: grille compacte 2 colonnes + scroll hint */}
        <div className="grid grid-cols-2 gap-2 sm:hidden">
          {GALLERY_IMAGES.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(index)}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-blush/40 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-neon"
              aria-label={`Agrandir : ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="45vw"
                className="object-cover transition-transform duration-500 group-active:scale-105"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-2 pb-2 pt-8 text-[10px] text-white/90">
                Voir
              </span>
            </button>
          ))}
        </div>

        {/* Desktop / tablet: masonry */}
        <div className="hidden columns-2 gap-4 sm:block lg:columns-3">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.03 }}
              onClick={() => setActive(index)}
              className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-neon"
              aria-label={`Agrandir : ${image.alt}`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  index % 3 === 0
                    ? "aspect-[3/4]"
                    : index % 3 === 1
                      ? "aspect-square"
                      : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox plein écran */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/95 p-3 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Photo en plein écran"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg text-white sm:right-6 sm:top-6"
              aria-label="Fermer"
            >
              ✕
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white sm:left-6"
              aria-label="Photo précédente"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white sm:right-6"
              aria-label="Photo suivante"
            >
              ›
            </button>

            <motion.div
              key={GALLERY_IMAGES[active].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative h-[78svh] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={GALLERY_IMAGES[active].src}
                alt={GALLERY_IMAGES[active].alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </motion.div>

            <p className="absolute bottom-4 left-1/2 max-w-[90%] -translate-x-1/2 text-center text-xs text-white/70 sm:bottom-6 sm:text-sm">
              {GALLERY_IMAGES[active].alt}
              <span className="mt-1 block text-white/40">
                {active + 1} / {GALLERY_IMAGES.length}
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
