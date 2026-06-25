import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, readAllData } from "@/lib/data-server";
import type { DataKey } from "@/types";

const VALID_KEYS: DataKey[] = [
  "hero", "settings", "seo", "footer", "navigation", "statistics",
  "achievements", "timeline", "news", "gallery", "videos", "speeches",
  "testimonials", "quotes", "contact", "about", "journey", "faq",
  "events", "media", "analytics", "users",
  "development-works", "vision", "covid", "sports-complex",
  "announcements", "popups", "downloads", "offices", "banners",
];

function isValidKey(key: string): key is DataKey {
  return VALID_KEYS.includes(key as DataKey);
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;

  if (key === "backup") {
    const data = await readAllData();
    return NextResponse.json(data);
  }

  if (!isValidKey(key)) {
    return NextResponse.json({ error: "Invalid key" }, { status: 404 });
  }

  const data = await readData(key);
  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;

  if (!isValidKey(key)) {
    return NextResponse.json({ error: "Invalid key" }, { status: 404 });
  }

  try {
    const body = await request.json();
    await writeData(key, body);
    return NextResponse.json(body);
  } catch {
    return NextResponse.json({ error: "Failed to write data" }, { status: 500 });
  }
}
