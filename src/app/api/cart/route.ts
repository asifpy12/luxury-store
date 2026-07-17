import { and, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cartItems } from "@/db/schema";
import { getCartLines } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sid = req.nextUrl.searchParams.get("sid");
  if (!sid) return NextResponse.json({ lines: [] });
  const lines = await getCartLines(sid);
  return NextResponse.json({ lines });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    sid?: string;
    productId?: number;
    quantity?: number;
  };
  const { sid, productId } = body;
  const quantity = Math.max(1, body.quantity ?? 1);
  if (!sid || !productId) {
    return NextResponse.json({ error: "sid and productId required" }, { status: 400 });
  }

  const [existing] = await db
    .select()
    .from(cartItems)
    .where(
      and(eq(cartItems.sessionId, sid), eq(cartItems.productId, productId)),
    )
    .limit(1);

  if (existing) {
    await db
      .update(cartItems)
      .set({ quantity: existing.quantity + quantity })
      .where(eq(cartItems.id, existing.id));
  } else {
    await db.insert(cartItems).values({ sessionId: sid, productId, quantity });
  }

  const lines = await getCartLines(sid);
  return NextResponse.json({ lines });
}

export async function PATCH(req: NextRequest) {
  const body = (await req.json()) as { itemId?: number; quantity?: number };
  const { itemId, quantity } = body;
  if (!itemId || quantity === undefined) {
    return NextResponse.json({ error: "itemId and quantity required" }, { status: 400 });
  }

  if (quantity <= 0) {
    await db.delete(cartItems).where(eq(cartItems.id, itemId));
  } else {
    await db
      .update(cartItems)
      .set({ quantity })
      .where(eq(cartItems.id, itemId));
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const itemId = Number(req.nextUrl.searchParams.get("itemId"));
  if (!itemId) {
    return NextResponse.json({ error: "itemId required" }, { status: 400 });
  }
  await db.delete(cartItems).where(eq(cartItems.id, itemId));
  return NextResponse.json({ ok: true });
}
