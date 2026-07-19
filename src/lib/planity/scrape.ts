import * as cheerio from "cheerio";
import type { ServiceCategory, ServiceItem, ServicesResponse } from "@/lib/types";
import fallback from "@/data/services.fallback.json";
import { readServicesCache, writeServicesCache } from "@/lib/planity/cache";

const DEFAULT_URL = "https://www.planity.com/mc-beauty-62430-sallaumines";

const CATEGORY_HINTS = [
  "Ongles mains",
  "Ongles pieds",
  "Réhaussement de cils",
  "Rehaussement de cils",
  "Cil à cil",
  "Volume Mixte",
  "Volume Russe",
  "Maquillage",
];

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parsePrice(text: string) {
  const from = text.match(/à partir de\s*(\d+(?:[.,]\d{1,2})?)\s*€/i);
  if (from) return `à partir de ${from[1].replace(",", ".")} €`;
  const match = text.match(/(\d+(?:[.,]\d{1,2})?)\s*€/);
  return match ? `${match[1].replace(",", ".")} €` : text.trim();
}

/**
 * Parse HTML Planity — structure SPA variable + heuristique texte.
 */
export function parsePlanityHtml(html: string): ServiceCategory[] {
  const $ = cheerio.load(html);
  const categories: ServiceCategory[] = [];

  const categoryNodes = $(
    '[data-testid*="category"], .service-category, section[class*="Service"], [class*="category"]',
  );

  if (categoryNodes.length > 0) {
    categoryNodes.each((_, el) => {
      const name =
        $(el).find("h2, h3, [class*='title']").first().text().trim() ||
        "Prestations";
      const services: ServiceItem[] = [];

      $(el)
        .find('[data-testid*="service"], .service, li, article')
        .each((i, serviceEl) => {
          const serviceName = $(serviceEl)
            .find("h3, h4, [class*='name'], strong")
            .first()
            .text()
            .trim();
          const fullText = $(serviceEl).text().replace(/\s+/g, " ").trim();
          if (!serviceName || serviceName.length < 2) return;

          const priceMatch = fullText.match(/(\d+(?:[.,]\d{1,2})?)\s*€/);
          const durationMatch = fullText.match(/(\d+\s*h(?:\s*\d+min)?|\d+\s*min)/i);
          if (!priceMatch && !durationMatch) return;

          services.push({
            id: `${slugify(serviceName)}-${i}`,
            name: serviceName,
            price: priceMatch ? parsePrice(priceMatch[0]) : "sur devis",
            duration: durationMatch ? durationMatch[1].replace(/\s+/g, " ") : undefined,
          });
        });

      if (services.length > 0) {
        categories.push({
          id: slugify(name) || `cat-${categories.length}`,
          name,
          services,
        });
      }
    });
  }

  // Heuristique adaptée à la page MC Beauty Planity
  if (categories.length === 0) {
    const text = $("body").text().replace(/\s+/g, " ");
    const foundCats = CATEGORY_HINTS.filter((c) => text.includes(c));

    if (foundCats.length > 0) {
      for (let i = 0; i < foundCats.length; i++) {
        const name = foundCats[i];
        const start = text.indexOf(name);
        const end =
          i + 1 < foundCats.length
            ? text.indexOf(foundCats[i + 1], start + 1)
            : text.indexOf("Où se situe", start + 1);
        const chunk = text.slice(start, end > start ? end : start + 1200);
        const services: ServiceItem[] = [];

        // "Nom … 1h 30min 25 €" / "Dépose seule 45min à partir de10 €"
        const re =
          /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9\s'’()\-\/]{2,60}?)\s+(\d+\s*h(?:\s*\d+\s*min)?|\d+\s*min)\s*(à partir de\s*)?(\d+(?:[.,]\d{1,2})?)\s*€/gi;
        let match: RegExpExecArray | null;
        let idx = 0;
        while ((match = re.exec(chunk)) !== null) {
          const serviceName = match[1].trim();
          if (CATEGORY_HINTS.some((h) => serviceName.includes(h))) continue;
          if (serviceName.length < 3 || serviceName.length > 55) continue;
          services.push({
            id: `${slugify(serviceName)}-${idx++}`,
            name: serviceName,
            duration: match[2].replace(/\s+/g, " "),
            price: match[3]
              ? `à partir de ${match[4].replace(",", ".")} €`
              : `${match[4].replace(",", ".")} €`,
          });
        }

        if (services.length > 0) {
          categories.push({
            id: slugify(name),
            name,
            services,
          });
        }
      }
    }
  }

  if (categories.length === 0) {
    const lines = $("body")
      .text()
      .split("\n")
      .map((l) => l.replace(/\s+/g, " ").trim())
      .filter(Boolean);

    const services: ServiceItem[] = [];
    for (const [i, line] of lines.entries()) {
      const match = line.match(/^(.{3,80}?)\s+(\d+(?:[.,]\d{1,2})?\s*€)$/);
      if (!match) continue;
      services.push({
        id: `parsed-${i}`,
        name: match[1].trim(),
        price: parsePrice(match[2]),
      });
    }

    if (services.length > 0) {
      categories.push({
        id: "prestations",
        name: "Prestations",
        services: services.slice(0, 40),
      });
    }
  }

  return categories;
}

async function fetchPlanityHtml(url: string) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml",
      "Accept-Language": "fr-FR,fr;q=0.9",
    },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error(`Planity HTTP ${res.status}`);
  }

  return res.text();
}

export async function getServices(): Promise<ServicesResponse> {
  const cached = await readServicesCache();
  if (cached) return cached;

  const url =
    process.env.PLANITY_SCRAPE_URL ??
    process.env.NEXT_PUBLIC_PLANITY_URL ??
    DEFAULT_URL;

  if (url.includes("planity.com")) {
    try {
      const html = await fetchPlanityHtml(url);
      const categories = parsePlanityHtml(html);

      if (categories.length > 0) {
        const payload: ServicesResponse = {
          source: "planity",
          updatedAt: new Date().toISOString(),
          categories,
        };
        await writeServicesCache(payload);
        return payload;
      }
    } catch (error) {
      console.warn("[planity] scrape failed, using fallback:", error);
    }
  }

  // Fallback = catalogue Planity MC Beauty déjà synchronisé manuellement
  return {
    ...(fallback as ServicesResponse),
    source: "fallback",
    updatedAt: new Date().toISOString(),
  };
}
