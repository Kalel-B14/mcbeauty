"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LINKS } from "@/lib/constants";

/**
 * Hero full-bleed professionnel :
 * - image 4K, ratio natif ~17:10
 * - quasi pleine largeur (98%) pour éviter les grosses bandes
 * - object-cover cadré sur les mains, sans déformation
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#e8c2b0]"
      aria-label="Accueil mc Beauty"
    >
      <div className="relative mx-auto w-[98%] max-w-[1920px]">
        {/* Ratio proche de la photo source (~1.70) */}
        <div className="relative aspect-[17/10] w-full sm:aspect-[17/10]">
          <Image
            src="/images/hero/hero-4k.jpg"
            alt="Manucure mc Beauty — moment beauté"
            fill
            priority
            quality={100}
            sizes="(max-width: 1920px) 98vw, 1920px"
            className="object-cover object-[center_38%] sm:object-[center_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-black/10" />

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center sm:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-balance text-[1.3rem] font-medium leading-snug tracking-wide text-white drop-shadow-sm sm:text-3xl md:text-4xl lg:text-[2.55rem]"
            >
              Révélez votre beauté,
              <br className="hidden sm:block" /> ongles, cils & maquillage
            </motion.h1>

            <motion.a
              href={LINKS.planity}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 inline-flex min-h-11 min-w-[9.5rem] items-center justify-center border border-white bg-black/15 px-7 text-[13px] font-medium tracking-[0.08em] text-white backdrop-blur-[2px] transition-colors hover:bg-white hover:text-ink sm:mt-8 sm:min-h-12 sm:text-sm"
            >
              Réserver
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
