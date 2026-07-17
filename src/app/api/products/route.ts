import { NextRequest, NextResponse } from "next/server";
import { listProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const q = sp.get("q") ?? undefined;
  const category = sp.get("category") ?? undefined;
  const featuredParam = sp.get("featured");
  const featured =
    featuredParam === "true" ? true : featuredParam === "false" ? false : undefined;

  const products = await listProducts({
    q,
    categorySlug: category,
    featured,
    limit: 48,
  });

  return NextResponse.json({ products });
}
