import { NextRequest, NextResponse, after } from "next/server";
import { Resend } from "resend";
import { put } from "@vercel/blob";
import nodemailer from "nodemailer";
import { recordMailFailure } from "@/lib/mail-status";

export const runtime = "nodejs";

const TEST_FROM = "우인산업 홈페이지 <onboarding@resend.dev>";
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

// Resend가 보내지 못할 때 Gmail 계정으로 직접 보낸다. 계정·앱 비밀번호는 Vercel 환경변수에만 둔다.
async function sendViaGmail(mail: { to: string[]; subject: string; html: string; replyTo?: string }): Promise<boolean> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) return false;
  const port = Number(process.env.SMTP_PORT || 465);
  try {
    await nodemailer
      .createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: { user, pass },
      })
      .sendMail({
        from: `"우인산업 홈페이지" <${user}>`,
        to: mail.to,
        ...(mail.replyTo ? { replyTo: mail.replyTo } : {}),
        subject: mail.subject,
        html: mail.html,
      });
    return true;
  } catch (err) {
    console.error("Gmail SMTP send failed:", err);
    return false;
  }
}

async function sendReceipt(resend: Resend, from: string, to: string, serviceType: string) {
  if (to.length > 254 || !EMAIL_RE.test(to)) return;
  // 고객이 쓴 문장은 다시 싣지 않는다 (남의 주소로 광고 문구를 보내는 통로가 되지 않도록)
  const type = /^[가-힣·\s-]{1,20}$/.test(serviceType) ? serviceType : "";
  const at = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });
  const row = (label: string, value: string) =>
    `<tr><td style="padding:10px 14px;font-weight:bold;color:#1c3177;width:90px;">${label}</td><td style="padding:10px 14px;">${esc(value)}</td></tr>`;
  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: "sseriza00@gmail.com",
      subject: "[우인산업] 견적 문의가 접수되었습니다",
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;color:#374151;">
          <h2 style="color:#1c3177;margin:0 0 16px;font-size:18px;">견적 문의가 접수되었습니다</h2>
          <p style="margin:0;line-height:1.7;">
            안녕하세요, (주)우인산업입니다.<br/>
            홈페이지로 보내 주신 견적 문의가 정상적으로 접수되었습니다.<br/>
            담당자가 직접 확인한 뒤 연락드리겠습니다.
          </p>
          <table style="width:100%;border-collapse:collapse;margin:20px 0;background:#f3f6ff;">
            ${type ? row("공사 종류", type) : ""}
            ${row("접수 시각", at)}
          </table>
          <p style="margin:0;line-height:1.7;">
            급하시면 <a href="tel:031-662-7890" style="color:#1c3177;font-weight:bold;">031-662-7890</a>(평일 09:00~18:00)으로 전화해 주세요.<br/>
            추가 사진이나 도면이 있으면 이 메일에 회신으로 보내 주세요.
          </p>
          <p style="margin:24px 0 0;font-size:12px;color:#9ca3af;line-height:1.6;">
            본인이 문의하지 않으셨다면 이 메일은 무시하셔도 됩니다.<br/>
            (주)우인산업 · 경기도 평택시 목천로 74-28 · TEL 031-662-7890
          </p>
        </div>
      `,
      text: [
        "안녕하세요, (주)우인산업입니다.",
        "홈페이지로 보내 주신 견적 문의가 정상적으로 접수되었습니다.",
        "담당자가 직접 확인한 뒤 연락드리겠습니다.",
        "",
        ...(type ? [`공사 종류: ${type}`] : []),
        `접수 시각: ${at}`,
        "",
        "급하시면 031-662-7890(평일 09:00~18:00)으로 전화해 주세요.",
        "추가 사진이나 도면이 있으면 이 메일에 회신으로 보내 주세요.",
        "",
        "본인이 문의하지 않으셨다면 이 메일은 무시하셔도 됩니다.",
        "(주)우인산업 · 경기도 평택시 목천로 74-28",
      ].join("\n"),
    });
    if (error) console.error("Receipt mail failed:", error);
  } catch (err) {
    console.error("Receipt mail failed:", err);
  }
}

async function saveInquiry(
  inquiry: Record<string, unknown>,
  folder = "inquiries"
): Promise<boolean> {
  try {
    const now = new Date();
    // sv-SE 로캘은 "YYYY-MM-DD HH:MM:SS" 형식이라 날짜별 폴더·시각 파일명으로 쓰기 좋다
    const [day, time] = now
      .toLocaleString("sv-SE", { timeZone: "Asia/Seoul" })
      .split(" ");
    await put(
      `${folder}/${day}/${time.replace(/:/g, "")}.json`,
      JSON.stringify({ receivedAt: now.toISOString(), ...inquiry }, null, 2),
      {
        access: "private",
        contentType: "application/json; charset=utf-8",
        addRandomSuffix: true,
      }
    );
    return true;
  } catch (err) {
    console.error("Inquiry backup save failed:", err);
    return false;
  }
}

interface UploadedFile {
  name: string;
  url: string;
}

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      phone,
      email,
      serviceType,
      location,
      message,
      files,
      _hp,
      _elapsed,
    }: {
      name: string;
      phone: string;
      email: string;
      serviceType: string;
      location?: string;
      message: string;
      files?: UploadedFile[];
      _hp?: string;
      _elapsed?: number;
    } = body;

    // 허니팟이 채워졌으면 봇으로 보고 버린다 (봇에게는 성공처럼 보여줌)
    if (_hp) {
      return NextResponse.json({ success: true });
    }

    // 스팸 키워드 필터 (투자사기·영문 광고성 메일 차단)
    const SPAM_KEYWORDS = [
      "investment", "invest", "roi", "return on investment",
      "financial consultant", "loan funding", "funding program",
      "collaboration", "capital returns", "diversified",
      "sir/madam", "attn:", "dear sir", "dear madam",
      "gulf cooperation", "saudi arabia", "cryptocurrency",
      "bitcoin", "forex", "binary option", "wire transfer",
      "inheritance", "beneficiary", "next of kin",
    ];
    // 단어 단위로만 찾는다 (글자 조각으로 찾으면 "android"에 "roi"가 걸림). 이메일 주소는 검사하지 않는다.
    const text = `${message ?? ""} ${name ?? ""}`.toLowerCase();
    const spamWord = SPAM_KEYWORDS.find((kw) =>
      new RegExp(`(?<![a-z0-9])${kw.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}(?![a-z0-9])`).test(text)
    );
    // 폼을 연 지 3초 안에 보낸 제출 (경과 시간은 브라우저가 직접 재서 보내므로 기기 시계와 무관)
    const tooFast = typeof _elapsed === "number" && _elapsed < 3000;
    if (spamWord || tooFast) {
      // 오판일 수 있으므로 버리지 않고 별도 폴더에 보관 (스패머에게는 성공처럼 보여줌)
      await saveInquiry(
        { name, phone, email, serviceType, location: location || "", message,
          files: Array.isArray(files) ? files : [], spamReason: spamWord ? `keyword:${spamWord}` : "too_fast" },
        "inquiries/spam"
      );
      return NextResponse.json({ success: true });
    }

    if (!name || !phone || !serviceType || !message) {
      return NextResponse.json(
        { error: "필수 항목을 모두 입력해 주세요." },
        { status: 400 }
      );
    }

    // 첨부파일은 서버를 거치지 않고 브라우저에서 Vercel Blob으로 바로 업로드됨.
    // 여기선 그 결과 URL만 받아 메일 본문에 다운로드 링크로 넣는다
    // (직접 첨부하지 않으므로 서버리스 함수 요청 본문 크기 제한에 걸리지 않음).
    const uploadedFiles = Array.isArray(files) ? files : [];

    // 메일 설정이 깨져도 문의가 사라지지 않도록, 발송 전에 먼저 Blob에 저장한다.
    const saved = await saveInquiry({
      name, phone, email, serviceType, location: location || "", message, files: uploadedFiles,
    });
    const mailFailed = (status: number, fallback: string) =>
      NextResponse.json(
        {
          error: saved
            ? "문의 내용은 저장되었지만 담당자 알림 메일을 보내지 못했습니다."
            : fallback,
        },
        { status }
      );

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set");
      return mailFailed(500, "메일 설정 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    }
    const resend = new Resend(apiKey);

    const toList = (process.env.EMAIL_TO || "sseriza00@gmail.com")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    // Blob 스토어가 Private라 원본 URL은 토큰 없이 열람 불가 — 우리 서버가 인증을
    // 대신 처리하는 다운로드 프록시(/api/attachment) 링크를 메일에 넣는다.
    const origin = new URL(request.url).origin;
    const fileListHtml =
      uploadedFiles.length > 0
        ? uploadedFiles
            .map((f) => {
              const proxyUrl = `${origin}/api/attachment?url=${encodeURIComponent(
                f.url
              )}&name=${encodeURIComponent(f.name)}`;
              return `<a href="${proxyUrl}" style="color:#1c3177;text-decoration:underline;" target="_blank" rel="noopener noreferrer">📎 ${esc(f.name)}</a>`;
            })
            .join("<br/>")
        : "없음";

    const mail = {
      from: process.env.EMAIL_FROM || TEST_FROM,
      to: toList,
      ...(email && EMAIL_RE.test(email.trim()) ? { replyTo: email.trim() } : {}),
      subject: `[우인산업 견적문의] ${name}님 / ${serviceType}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
          <h2 style="color:#1c3177;margin-bottom:24px;border-bottom:2px solid #1c3177;padding-bottom:12px;">
            📋 새 견적 문의가 접수되었습니다
          </h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr style="background:#f3f6ff;">
              <td style="padding:10px 14px;font-weight:bold;color:#1c3177;width:120px;">이름</td>
              <td style="padding:10px 14px;">${esc(name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 14px;font-weight:bold;color:#1c3177;">연락처</td>
              <td style="padding:10px 14px;">${esc(phone)}</td>
            </tr>
            <tr style="background:#f3f6ff;">
              <td style="padding:10px 14px;font-weight:bold;color:#1c3177;">이메일</td>
              <td style="padding:10px 14px;">${esc(email || "-")}</td>
            </tr>
            <tr>
              <td style="padding:10px 14px;font-weight:bold;color:#1c3177;">공사 종류</td>
              <td style="padding:10px 14px;">${esc(serviceType)}</td>
            </tr>
            <tr style="background:#f3f6ff;">
              <td style="padding:10px 14px;font-weight:bold;color:#1c3177;">공사 위치</td>
              <td style="padding:10px 14px;">${esc(location || "-")}</td>
            </tr>
            <tr>
              <td style="padding:10px 14px;font-weight:bold;color:#1c3177;">첨부파일</td>
              <td style="padding:10px 14px;">${fileListHtml}</td>
            </tr>
          </table>
          <div style="margin-top:20px;background:#f9fafb;border-radius:8px;padding:16px;">
            <p style="font-weight:bold;color:#1c3177;margin:0 0 8px;">문의 내용</p>
            <p style="margin:0;white-space:pre-wrap;color:#374151;">${esc(message)}</p>
          </div>
          <p style="margin-top:24px;font-size:12px;color:#9ca3af;">
            접수 시각: ${new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })}
          </p>
        </div>
      `,
    };

    let { error } = await resend.emails.send(mail);
    const sentFromDomain = !error && !mail.from.includes("@resend.dev");
    // 회사 도메인 미인증·요청 한도 초과 등으로 Resend가 못 보내면 Gmail로 담당자에게 직접 보낸다
    if (error) {
      console.error("Resend failed, trying Gmail SMTP:", error);
      const replyTo = "replyTo" in mail ? mail.replyTo : undefined;
      if (await sendViaGmail({ to: toList, subject: mail.subject, html: mail.html, replyTo })) error = null;
    }
    // Gmail로도 못 보냈을 때(미설정·실패)만 마지막 수단으로 Resend 공용 시험 주소로 다시 보낸다
    if (error?.name === "validation_error") {
      console.error("Resend rejected, retrying from test sender:", error);
      if (!mail.from.includes("@resend.dev")) {
        ({ error } = await resend.emails.send({ ...mail, from: TEST_FROM }));
      }
      // 시험 주소는 Resend 가입 이메일로만 보낼 수 있고, 거절 메시지 괄호 안에 그 주소가 있다
      const owner =
        error?.name === "validation_error"
          ? error.message.match(/\(([^()\s]+@[^()\s]+)\)/)?.[1]
          : undefined;
      if (owner) {
        ({ error } = await resend.emails.send({ ...mail, from: TEST_FROM, to: [owner] }));
      }
    }

    if (error) {
      console.error("Resend error:", error);
      await recordMailFailure(error);
      return mailFailed(500, "메일 발송에 실패했습니다.");
    }

    // 시험 주소로는 고객에게 보낼 수 없으므로 회사 도메인으로 나간 경우에만 접수 확인 메일을 보낸다
    if (email && sentFromDomain) {
      after(() => sendReceipt(resend, mail.from, email.trim(), serviceType));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
