import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/mongodb";
import type { ContentOverrides } from "@/i18n/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public: admin-edited site text overrides, keyed by content key. */
export async function GET() {
  try {
    const docs = await getDatabase()
      .collection<{ _id: string; en?: string; ja?: string }>("siteContent")
      .find({})
      .toArray();

    const overrides: ContentOverrides = {};
    for (const doc of docs) {
      overrides[doc._id] = {
        ...(doc.en ? { en: doc.en } : {}),
        ...(doc.ja ? { ja: doc.ja } : {}),
      };
    }
    return NextResponse.json(overrides);
  } catch (error) {
    console.error("Site content lookup failed:", error);
    // The site still works with built-in defaults.
    return NextResponse.json({});
  }
}
