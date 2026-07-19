import { NextResponse } from "next/server";
import { getServices } from "@/lib/planity/scrape";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getServices();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("[api/services]", error);
    return NextResponse.json(
      { error: "Impossible de récupérer les prestations." },
      { status: 500 },
    );
  }
}
