import { NextRequest, NextResponse } from "next/server";
import { list, del } from "@vercel/blob";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 개인정보 처리방침의 "문의 처리 완료 후 최대 1년 보관 후 파기"에 맞춰 1년 지난 문의·첨부파일을 지운다.
const RETENTION_MS = 365 * 24 * 60 * 60 * 1000;
const PREFIXES = ["inquiries/", "attachments/"];

/** Vercel Cron이 매일 호출한다 (vercel.json). */
export async function GET(request: NextRequest) {
  // CRON_SECRET을 설정하면 Vercel Cron만 호출 가능. 미설정이어도 1년 지난 파일만 지우므로 외부 호출의 피해는 없다.
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "BLOB_READ_WRITE_TOKEN 미설정" }, { status: 500 });
  }

  const cutoff = Date.now() - RETENTION_MS;
  const deleted: Record<string, number> = {};
  for (const prefix of PREFIXES) {
    deleted[prefix] = 0;
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      const expired = page.blobs
        .filter((b) => new Date(b.uploadedAt).getTime() < cutoff)
        .map((b) => b.url);
      if (expired.length) {
        await del(expired);
        deleted[prefix] += expired.length;
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
  }

  return NextResponse.json({ ok: true, cutoff: new Date(cutoff).toISOString(), deleted });
}
