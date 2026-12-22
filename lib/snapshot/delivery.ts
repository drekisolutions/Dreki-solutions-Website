import type { Snapshot } from "./validation.ts";

export function isSnapshotDeliveryConfigured() {
  return Boolean(process.env.RESEND_API_KEY?.trim() && process.env.AUDIT_FROM_EMAIL?.trim());
}

export function buildSnapshotEmail(data: Snapshot, source: string) {
  return {
    from: process.env.AUDIT_FROM_EMAIL?.trim(),
    to: ["brett@dreki-solutions.ai"],
    reply_to: data.email,
    subject: "Free snapshot request: " + data.company,
    text: [
      "Name: " + data.firstName + " " + data.lastName,
      "Email: " + data.email,
      "Company: " + data.company,
      "Website: " + data.website,
      "Phone: " + data.phone,
      "Requested focus: " + data.bottleneck,
      "Terms and Privacy Policy agreement: yes",
      "Request ID: " + data.submissionId,
      "Source URL: " + source,
    ].join("\n"),
  };
}

export async function deliverSnapshotRequest(data: Snapshot, source: string): Promise<boolean> {
  if (!isSnapshotDeliveryConfigured()) return false;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY?.trim()}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `snapshot/${data.submissionId}`,
      },
      body: JSON.stringify(buildSnapshotEmail(data, source)),
      signal: AbortSignal.timeout(10_000),
    });
    const result = await response.json().catch(() => null);
    return response.ok && typeof result?.id === "string" && result.id.trim().length > 0;
  } catch {
    return false;
  }
}
