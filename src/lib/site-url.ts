// VERCEL_URL은 배포마다 바뀌는 고유 주소라 쓰지 않고, 고정된 프로덕션 도메인을 쓴다.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
