"use client";

import { motion } from "framer-motion";
import { LINKS, SITE } from "@/lib/constants";
import {
  FacebookIcon,
  GmailIcon,
  GoogleIcon,
  InstagramIcon,
  PlanityIcon,
} from "@/components/ui/BrandIcons";

const channels = [
  {
    label: "Planity",
    href: LINKS.planity,
    description: "Réserver 24h/24 — confirmation immédiate",
    external: true,
    Icon: PlanityIcon,
  },
  {
    label: "Email",
    href: LINKS.email,
    description: SITE.email,
    external: false,
    Icon: GmailIcon,
  },
  {
    label: "Instagram",
    href: LINKS.instagram,
    description: "@mc_beauty62",
    external: true,
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: LINKS.facebook,
    description: "Mc beauty — 280 abonnés",
    external: true,
    Icon: FacebookIcon,
  },
  {
    label: "Google",
    href: LINKS.google,
    description: `${SITE.address}, ${SITE.city}`,
    external: true,
    Icon: GoogleIcon,
  },
] as const;

export function Contact() {
  return (
    <section id="contact" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-espresso px-6 py-14 text-cream sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-10 top-0 h-56 w-56 rounded-full bg-neon/35 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-stone/25 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-soft">
                Contact
              </p>
              <h2 className="mt-3 font-script text-5xl text-white sm:text-6xl">
                {SITE.name}
              </h2>
              <p className="mt-4 max-w-md text-cream/70">
                Un espace cosy & girly à Sallaumines. Réservez en ligne ou
                écrivez pour un devis maquillage.
              </p>
              <a
                href={LINKS.planity}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-neon px-8 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,79,163,0.4)] transition-transform hover:scale-[1.02]"
              >
                <PlanityIcon className="h-4 w-4" />
                Réserver maintenant
              </a>
            </div>

            <ul className="relative space-y-1">
              {channels.map((channel, index) => (
                <motion.li
                  key={channel.label}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 border-b border-white/10 py-4 transition-colors hover:border-neon/50"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-neon-soft transition-colors group-hover:bg-neon group-hover:text-white">
                      <channel.Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-cream group-hover:text-neon-soft">
                        {channel.label}
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-cream/55">
                        {channel.description}
                      </span>
                    </span>
                    <span className="text-neon-soft transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
