import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";
import { profile } from "@/data/profile";

// 주소가 있는(클릭 가능한) 링크만 집계 대상
const linkIds = profile.links.filter((l) => l.url).map((l) => l.id);
const validIds = new Set(linkIds);

async function getClicks() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null; // MONGODB_URI 미설정
  const client = await clientPromise;
  return client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection<{ linkId: string; count: number; updatedAt: Date }>("clicks");
}

// 모든 링크의 클릭 수를 한 번에 반환: { counts: { github: 42, ... } }
export async function GET() {
  const counts: Record<string, number> = Object.fromEntries(
    linkIds.map((id) => [id, 0]),
  );

  try {
    const clicks = await getClicks();
    if (clicks) {
      const docs = await clicks
        .find({ linkId: { $in: linkIds } }, { projection: { _id: 0, linkId: 1, count: 1 } })
        .toArray();
      for (const doc of docs) counts[doc.linkId] = doc.count ?? 0;
    }
  } catch (err) {
    console.error("[GET /api/click]", err);
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }

  return NextResponse.json(
    { counts },
    { headers: { "Cache-Control": "no-store" } },
  );
}

// 클릭 1회 기록: body { linkId }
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

  try {
    const clicks = await getClicks();
    if (!clicks) {
      // MONGODB_URI가 없으면 집계는 건너뛰고 링크 이동은 그대로 동작
      return NextResponse.json({ ok: false, reason: "db not configured" });
    }
    await clicks.updateOne(
      { linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
  } catch (err) {
    console.error("[POST /api/click]", err);
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
