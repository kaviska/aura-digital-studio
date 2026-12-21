import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";
import { contentDefaults } from "@/i18n/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_LENGTH = 5000;

type Item = { key: string; en?: unknown; ja?: unknown };

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
}

/**
 * Admin: save site text. Each item stores only values that differ from the
 * built-in default; an empty or default value removes the override.
 */
export async function PUT(request: Request) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const items: Item[] = Array.isArray(body?.items) ? body.items : [];

    if (items.length === 0 || items.length > 500) {
      return NextResponse.json({ error: "Nothing to save." }, { status: 400 });
    }

    const collection = getDatabase().collection<{
      _id: string;
      en?: string;
      ja?: string;
      updatedAt: Date;
    }>("siteContent");

    for (const item of items) {
      const field = contentDefaults[item.key];
      if (!field) continue; // ignore unknown keys

      const en = clean(item.en);
      const ja = clean(item.ja);
      const set: { en?: string; ja?: string; updatedAt: Date } = { updatedAt: new Date() };
      const unset: Record<string, ""> = {};

      if (en && en !== field.en) set.en = en;
      else unset.en = "";
      if (ja && ja !== field.ja) set.ja = ja;
      else unset.ja = "";

      if (!set.en && !set.ja) {
        await collection.deleteOne({ _id: item.key });
      } else {
        await collection.updateOne(
          { _id: item.key },
          { $set: set, ...(Object.keys(unset).length ? { $unset: unset } : {}) },
          { upsert: true },
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("Site content save failed:", error);
    return NextResponse.json({ error: "Unable to save site text" }, { status: 500 });
  }
}
