import { promises as fs } from "fs";
import path from "path";
import type { ServicesResponse } from "@/lib/types";

const CACHE_DIR = path.join(process.cwd(), ".cache");
const CACHE_FILE = path.join(CACHE_DIR, "planity-services.json");

function getTtlMs() {
  const hours = Number(process.env.PLANITY_CACHE_TTL_HOURS ?? "12");
  return (Number.isFinite(hours) ? hours : 12) * 60 * 60 * 1000;
}

export async function readServicesCache(): Promise<ServicesResponse | null> {
  try {
    const raw = await fs.readFile(CACHE_FILE, "utf8");
    const data = JSON.parse(raw) as ServicesResponse & { cachedAt?: string };
    const cachedAt = data.cachedAt ?? data.updatedAt;
    const age = Date.now() - new Date(cachedAt).getTime();
    if (Number.isNaN(age) || age > getTtlMs()) return null;
    return {
      source: "cache",
      updatedAt: data.updatedAt,
      categories: data.categories,
    };
  } catch {
    return null;
  }
}

export async function writeServicesCache(
  payload: Omit<ServicesResponse, "source"> & { source?: ServicesResponse["source"] },
) {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const body = {
    ...payload,
    source: "planity" as const,
    cachedAt: new Date().toISOString(),
  };
  await fs.writeFile(CACHE_FILE, JSON.stringify(body, null, 2), "utf8");
}
