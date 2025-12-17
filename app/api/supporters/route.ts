import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db, schema } from "@/lib/db/client";

export async function GET() {
  if (!db) {
    return NextResponse.json({ count: 0, warning: "NEON_DATABASE_URL not set" });
  }

  const [row] = await db
    .select({ count: sql<number>`count(*)` })
    .from(schema.supporters);

  return NextResponse.json({ count: Number(row?.count || 0) });
}

export async function POST(request: Request) {
  if (!db) {
    return NextResponse.json(
      { error: "Database not configured (NEON_DATABASE_URL missing)" },
      { status: 503 },
    );
  }

  const data = await request.json().catch(() => undefined);
  const nombre = typeof data?.nombre === "string" ? data.nombre.trim() : "";
  const telefono = typeof data?.telefono === "string" ? data.telefono.trim() : "";
  const barrio = typeof data?.barrio === "string" ? data.barrio.trim() : "";

  if (!nombre || !telefono || !barrio) {
    return NextResponse.json(
      { error: "nombre, telefono y barrio son requeridos" },
      { status: 400 },
    );
  }

  await db.insert(schema.supporters).values({ nombre, telefono, barrio });

  return NextResponse.json({ ok: true });
}