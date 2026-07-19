"use client";

import { motion } from "framer-motion";
import { LINKS } from "@/lib/constants";
import { RATING, REVIEWS } from "@/data/reviews";

export function Reviews() {
  return (
    <section id="avis" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon">
            Avis clientes
          </p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
            ★ {RATING.value.toFixed(1)} — elles en parlent
          </h2>
          <p className="mt-4 text-muted">
            {RATING.count} avis sur Planity · 100 % de recommandations sur Facebook
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col justify-between border-t border-blush-deep/40 pt-5"
            >
              <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
                “{review.body}”
              </p>
              <footer className="mt-4 flex items-center justify-between text-xs text-muted">
                <span className="text-neon">{"★".repeat(Math.round(review.rating))}</span>
                <span>Planity</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={LINKS.planity}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-neon hover:text-neon-soft"
          >
            Voir les avis Planity →
          </a>
          <a
            href={LINKS.google}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted hover:text-ink"
          >
            Fiche Google →
          </a>
        </div>
      </div>
    </section>
  );
}
