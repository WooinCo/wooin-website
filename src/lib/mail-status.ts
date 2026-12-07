import { head, put } from "@vercel/blob";

const FAILURE_PATH = "status/mail-failure.json";

export async function recordMailFailure(reason: unknown) {
  try {
    await put(FAILURE_PATH, JSON.stringify({ at: new Date().toISOString(), reason }), {
      access: "private",
      contentType: "application/json; charset=utf-8",
      addRandomSuffix: false,
      allowOverwrite: true,
    });
  } catch (err) {
    console.error("Mail failure record save failed:", err);
  }
}

export async function lastMailFailureAt(): Promise<Date | null> {
  try {
    return (await head(FAILURE_PATH)).uploadedAt;
  } catch {
    return null;
  }
}
