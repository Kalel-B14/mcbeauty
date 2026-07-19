"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LINKS } from "@/lib/constants";
import type { ServicesResponse } from "@/lib/types";
import fallback from "@/data/services.fallback.json";

export function Services() {
  const [data, setData] = useState<ServicesResponse>(fallback as ServicesResponse);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/services");
        if (!res.ok) throw new Error("API error");
        const json = (await res.json()) as ServicesResponse;
        if (!cancelled) setData(json);
      } catch {
        if (!cancelled) setData(fallback as ServicesResponse);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="prestations" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon">
            Prestations
          </p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl md:text-6xl">
            Les soins de Cathia
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Tarifs issus de Planity — réservation en ligne 24h/24, paiement sur
            place.
          </p>
          {!loading && (
            <p className="mt-2 text-xs text-muted/70">
              Source :{" "}
              {data.source === "planity"
                ? "Planity (à jour)"
                : data.source === "cache"
                  ? "cache local"
                  : "catalogue Planity synchronisé"}
            </p>
          )}
        </div>

        <div className="mt-12 space-y-12">
          {data.categories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: catIndex * 0.04 }}
            >
              <h3 className="font-display text-3xl text-ink sm:text-4xl">
                {category.name}
              </h3>
              <ul className="mt-6 divide-y divide-blush-deep/35 border-y border-blush-deep/35">
                {category.services.map((service) => (
                  <li
                    key={service.id}
                    className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <div className="min-w-0">
                      <p className="text-base font-medium text-ink sm:text-lg">
                        {service.name}
                      </p>
                      {service.description && (
                        <p className="mt-1 text-sm text-muted">{service.description}</p>
                      )}
                      {service.duration && (
                        <p className="mt-1 text-xs uppercase tracking-wider text-stone">
                          {service.duration}
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 font-display text-2xl text-neon sm:text-right">
                      {service.price}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={LINKS.planity}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-8 text-sm font-semibold text-cream transition-colors hover:bg-neon"
          >
            Voir & réserver sur Planity
          </a>
        </div>
      </div>
    </section>
  );
}
