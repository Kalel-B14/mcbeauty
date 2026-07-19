"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  LINKS,
  NAV_LINKS,
  PRESTATION_LINKS,
  SECONDARY_LINKS,
  SITE,
  TOP_BAR,
} from "@/lib/constants";
import { InstagramIcon } from "@/components/ui/BrandIcons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [prestationsOpen, setPrestationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setPrestationsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPrestationsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#e8a0a8] bg-white shadow-[0_4px_14px_rgba(200,120,130,0.28)]">
      <a
        href={TOP_BAR.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-9 items-center justify-center bg-[#e8a0a8] px-3 py-2 text-center text-[12px] font-medium leading-snug tracking-wide text-white transition-colors hover:bg-[#e08f99] sm:text-[13px]"
      >
        {TOP_BAR.text}
      </a>

      <div className="relative mx-auto grid h-[4.25rem] max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:h-[4.75rem] sm:px-6">
        <div className="flex items-center gap-4 justify-self-start">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-px w-full bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-full bg-ink transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-px w-full bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>

          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 text-[13px] text-ink/55 transition-colors hover:text-ink md:inline-flex"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Instagram</span>
          </a>
        </div>

        <Link
          href="#top"
          className="justify-self-center"
          onClick={() => setOpen(false)}
          aria-label={SITE.name}
        >
          <span className="relative block h-14 w-14 overflow-hidden rounded-full sm:h-[4.25rem] sm:w-[4.25rem]">
            <Image
              src="/images/logo/logo-nav.png"
              alt={`Logo ${SITE.name}`}
              width={68}
              height={68}
              priority
              unoptimized
              className="h-full w-full object-cover"
            />
          </span>
        </Link>

        <div className="flex items-center justify-self-end">
          <a
            href="#contact"
            className="text-[13px] text-ink/55 transition-colors hover:text-ink"
          >
            Contact
          </a>
        </div>
      </div>

      <nav
        className="hidden border-t border-ink/[0.06] md:block"
        aria-label="Navigation secondaire"
      >
        <ul className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-3 lg:gap-8">
          <li className="relative" ref={dropdownRef}>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.02em] text-ink/80 transition-colors hover:text-neon lg:text-[13px]"
              aria-expanded={prestationsOpen}
              aria-haspopup="menu"
              onClick={() => setPrestationsOpen((v) => !v)}
            >
              Prestations
              <svg
                className={`h-3 w-3 transition-transform ${prestationsOpen ? "rotate-180" : ""}`}
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden
              >
                <path
                  d="M2.5 4.5 6 8l3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {prestationsOpen && (
              <div
                role="menu"
                className="absolute left-1/2 top-[calc(100%+0.65rem)] z-50 w-56 -translate-x-1/2 rounded-xl border border-ink/8 bg-white p-2 shadow-[0_16px_40px_rgba(42,34,36,0.12)]"
              >
                {PRESTATION_LINKS.map((link) => (
                  <a
                    key={link.label}
                    role="menuitem"
                    href={link.href}
                    onClick={() => setPrestationsOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-[13px] text-ink/80 transition-colors hover:bg-blush/50 hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </li>

          {SECONDARY_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="whitespace-nowrap text-[12px] font-medium tracking-[0.02em] text-ink/80 transition-colors hover:text-neon lg:text-[13px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] bg-white transition-all duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/8 px-4 py-4">
          <span className="relative block h-12 w-12 overflow-hidden rounded-full">
            <Image
              src="/images/logo/logo-nav.png"
              alt={SITE.name}
              width={48}
              height={48}
              unoptimized
              className="h-full w-full object-cover"
            />
          </span>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-ink"
            aria-label="Fermer le menu"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav
          className="flex h-[calc(100%-4.5rem)] flex-col gap-1 overflow-y-auto px-6 py-6"
          aria-label="Navigation mobile"
        >
          <p className="pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">
            Prestations
          </p>
          {PRESTATION_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-ink/8 py-3.5 text-base text-ink"
            >
              {link.label}
            </a>
          ))}
          <p className="pb-2 pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">
            Menu
          </p>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-ink/8 py-3.5 text-base text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={LINKS.planity}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex min-h-12 items-center justify-center border border-ink bg-ink text-sm font-medium text-white"
          >
            Réserver sur Planity
          </a>
        </nav>
      </div>
    </header>
  );
}
