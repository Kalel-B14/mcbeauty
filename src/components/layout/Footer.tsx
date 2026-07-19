import Image from "next/image";
import { LINKS, SITE } from "@/lib/constants";
import {
  FacebookIcon,
  GmailIcon,
  InstagramIcon,
  PlanityIcon,
} from "@/components/ui/BrandIcons";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-blush-deep/30 bg-espresso text-cream">
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-neon/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-stone/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="relative h-12 w-12 overflow-hidden rounded-full bg-blush ring-2 ring-neon/50">
              <Image
                src="/images/logo/logo-nav.png"
                alt={SITE.name}
                width={48}
                height={48}
                unoptimized
                className="h-full w-full object-cover"
              />
            </span>
            <p className="font-script text-4xl text-white">{SITE.name}</p>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream/65">
            {SITE.tagline} — ongles, cils & maquillage à {SITE.city}.
          </p>
          <p className="text-sm text-cream/55">
            {SITE.address}
            <br />
            {SITE.city}
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-neon hover:text-white"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-neon hover:text-white"
              aria-label="Facebook"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={LINKS.planity}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-neon hover:text-white"
              aria-label="Planity"
            >
              <PlanityIcon className="h-5 w-5" />
            </a>
            <a
              href={LINKS.email}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-neon hover:text-white"
              aria-label="Email"
            >
              <GmailIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-neon-soft">
            Naviguer
          </p>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>
              <a href="#visite" className="hover:text-neon-soft">
                Expérience vidéo
              </a>
            </li>
            <li>
              <a href="#prestations" className="hover:text-neon-soft">
                Prestations
              </a>
            </li>
            <li>
              <a href="#galerie" className="hover:text-neon-soft">
                Galerie
              </a>
            </li>
            <li>
              <a href="#avis" className="hover:text-neon-soft">
                Avis
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-neon-soft">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>
              <a href={LINKS.email} className="hover:text-neon-soft">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={LINKS.planity}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-soft"
              >
                Planity
              </a>
            </li>
            <li>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-soft"
              >
                Instagram @mc_beauty62
              </a>
            </li>
            <li>
              <a
                href={LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neon-soft"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 px-4 py-5 text-center text-xs text-cream/40 sm:px-6">
        © {new Date().getFullYear()} {SITE.legalName} — {SITE.owner}. Tous droits
        réservés.
      </div>
    </footer>
  );
}
