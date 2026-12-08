import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";
import { profile } from "@/data/profile";

const validIds = new Set(profile.links.map((l) => l.id));

export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "unknown link" }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    // MONGODB_URI가 없으면 집계는 건너뛰고 링크 이동은 그대로 동작
    return NextResponse.json({ ok: false, reason: "db not configured" });
  }

  const client = await clientPromise;
  await client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection("clicks")
    .updateOne(
      { linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );

  return NextResponse.json({ ok: true });
}
