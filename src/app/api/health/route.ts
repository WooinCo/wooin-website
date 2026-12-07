import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 견적 메일 발송 설정 점검. 메일을 실제로 보내지 않고 설정 상태만 확인한다.
 * 문제가 있으면 503과 함께 issues에 원인을 담는다. 키 값 자체는 절대 노출하지 않는다.
 */
export async function GET() {
  const issues: string[] = [];
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? "";
  const fromDomain = (from.match(/@([^>\s]+)/)?.[1] ?? "").toLowerCase();

  if (!apiKey) issues.push("RESEND_API_KEY 미설정");
  if (!fromDomain) issues.push("EMAIL_FROM 미설정 (Resend 시험용 주소로 발송되어 외부 수신자에게 거부됨)");
  else if (fromDomain.endsWith("resend.dev")) issues.push("EMAIL_FROM이 Resend 시험용 도메인(resend.dev)");
  if (!process.env.BLOB_READ_WRITE_TOKEN) issues.push("BLOB_READ_WRITE_TOKEN 미설정 (문의 백업 저장 불가)");

  let domainStatus: string = "unchecked";
  if (apiKey && fromDomain && !fromDomain.endsWith("resend.dev")) {
    try {
      const res = await fetch("https://api.resend.com/domains", {
        headers: { Authorization: `Bearer ${apiKey}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { data?: { name: string; status: string }[] };
        const d = data.data?.find((x) => x.name.toLowerCase() === fromDomain);
        domainStatus = d?.status ?? "not_found";
        if (domainStatus !== "verified") issues.push(`Resend 도메인 ${fromDomain} 상태: ${domainStatus}`);
      } else {
        // 발송 전용(제한) 키는 도메인 조회 권한이 없어 401/403이 난다 — 이 경우 판단 보류
        domainStatus = `unknown_http_${res.status}`;
      }
    } catch {
      domainStatus = "unknown_fetch_error";
    }
  }

  const ok = issues.length === 0;
  return NextResponse.json(
    { ok, fromDomain: fromDomain || null, domainStatus, issues, checkedAt: new Date().toISOString() },
    { status: ok ? 200 : 503 }
  );
}
