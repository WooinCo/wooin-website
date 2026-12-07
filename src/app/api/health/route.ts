import { NextResponse } from "next/server";
import { Resend } from "resend";
import { lastMailFailureAt } from "@/lib/mail-status";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * 견적 알림 메일 점검. 메일을 실제로 보내지 않고, 키 값 자체는 절대 노출하지 않는다.
 * issues(503): 알림이 담당자에게 가지 않거나 최근 실제 발송이 실패한 경우
 * warnings(200): 알림은 가지만 회사 도메인 미인증 등으로 우회 발송 중인 경우
 */
export async function GET() {
  const issues: string[] = [];
  const warnings: string[] = [];
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? "";
  const fromDomain = (from.match(/@([^>\s]+)/)?.[1] ?? "").toLowerCase();

  if (!apiKey) issues.push("RESEND_API_KEY 미설정 (알림 메일 발송 불가)");
  if (!process.env.BLOB_READ_WRITE_TOKEN) issues.push("BLOB_READ_WRITE_TOKEN 미설정 (문의 백업 저장 불가)");

  let domainStatus = "unchecked";
  if (apiKey) {
    if (!fromDomain || fromDomain.endsWith("resend.dev")) {
      domainStatus = "test_sender";
      warnings.push("발신 주소가 Resend 시험 주소 — 알림은 Resend 가입 이메일로만 가고, 고객 접수 확인 메일은 나가지 않음");
    } else {
      const { data, error } = await new Resend(apiKey).domains.list();
      if (error) {
        domainStatus = error.name;
        if (error.name === "invalid_api_Key" || error.name === "missing_api_key") {
          issues.push("Resend API 키가 유효하지 않음 (알림 메일 발송 불가)");
        } else {
          // 발송 전용 키는 도메인 조회 권한이 없다
          warnings.push(`도메인 인증 상태 확인 불가 (${error.name})`);
        }
      } else {
        domainStatus = data?.data.find((d) => d.name.toLowerCase() === fromDomain)?.status ?? "not_found";
        if (domainStatus !== "verified") {
          warnings.push(
            `회사 도메인(${fromDomain}) 인증 상태 ${domainStatus} — 알림은 Resend 가입 이메일로 우회 발송 중, 고객 접수 확인 메일은 나가지 않음`
          );
        }
      }
    }
  }

  const failedAt = await lastMailFailureAt();
  const hoursAgo = failedAt ? (Date.now() - failedAt.getTime()) / 3_600_000 : Infinity;
  if (hoursAgo < 48) {
    const when = hoursAgo < 1 ? "1시간 이내" : `${Math.round(hoursAgo)}시간 전`;
    issues.push(`${when} 실제 문의 알림 메일 발송 실패 (문의 내용은 저장됨)`);
  }

  const ok = issues.length === 0;
  return NextResponse.json(
    {
      ok,
      fromDomain: fromDomain || null,
      domainStatus,
      issues,
      warnings,
      lastMailFailureAt: failedAt?.toISOString() ?? null,
      checkedAt: new Date().toISOString(),
    },
    { status: ok ? 200 : 503 }
  );
}
