import { giveawayEmail, giveawayMessages } from "../../../lib/giveaway/content.ts";
import { validateGiveawayEntry } from "../../../lib/giveaway/validation.ts";

const MAX_BODY_BYTES = 16 * 1_024;
const JSON_HEADERS = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json; charset=utf-8",
} as const;

class PayloadTooLargeError extends Error {}

const attempts = new Map<string, { count: number; expires: number }>();

function jsonResponse(
  body: { ok: boolean; code: string; message: string },
  status: number,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: JSON_HEADERS,
  });
}

function webhookTarget(): URL | null {
  const raw = process.env.GIVEAWAY_WEBHOOK_URL?.trim();
  if (!raw) return null;

  try {
    const url = new URL(raw);
    if (url.username || url.password || !url.hostname) return null;
    const localHttp =
      url.protocol === "http:" &&
      process.env.NODE_ENV !== "production" &&
      (url.hostname === "127.0.0.1" || url.hostname === "localhost");
    if (url.protocol !== "https:" && !localHttp) return null;
    return url;
  } catch {
    return null;
  }
}

function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  let originUrl: URL;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }

  if (originUrl.origin === new URL(request.url).origin) return true;

  const configured =
    process.env.SITE_URL?.trim() || process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      if (originUrl.origin === new URL(configured).origin) return true;
    } catch {
      // Ignore a malformed site URL and keep checking known hosts.
    }
  }

  if (
    originUrl.protocol === "https:" &&
    (originUrl.hostname === "www.dreki-solutions.ai" ||
      originUrl.hostname === "dreki-solutions.ai")
  ) {
    return true;
  }

  return (
    process.env.NODE_ENV === "development" &&
    /^http:\/\/(localhost|127\.0\.0\.1):\d+$/u.test(origin) &&
    originUrl.host === request.headers.get("host")
  );
}

function rateLimited(request: Request): boolean {
  const now = Date.now();
  for (const [key, value] of attempts) {
    if (value.expires <= now) attempts.delete(key);
  }

  const ip =
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const key = ip.slice(0, 64);
  const entry = attempts.get(key) ?? { count: 0, expires: now + 600_000 };
  if (entry.count >= 8 || (!attempts.has(key) && attempts.size >= 10_000)) {
    return true;
  }
  entry.count += 1;
  attempts.set(key, entry);
  return false;
}

async function readBoundedJson(request: Request): Promise<unknown> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    throw new PayloadTooLargeError();
  }
  if (!request.body) throw new SyntaxError("Missing request body");

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let totalBytes = 0;
  let body = "";

  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    totalBytes += chunk.value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      throw new PayloadTooLargeError();
    }
    body += decoder.decode(chunk.value, { stream: true });
  }

  body += decoder.decode();
  return JSON.parse(body) as unknown;
}

function webhookErrors(payload: unknown): string[] {
  if (!payload || typeof payload !== "object" || !("errors" in payload)) {
    return [];
  }
  const { errors } = payload;
  if (!Array.isArray(errors)) return [];
  return errors.filter((item): item is string => typeof item === "string");
}

function webhookFailure(status: number, payload: unknown): Response {
  const errors = webhookErrors(payload);

  if (errors.some((error) => error.includes("not open"))) {
    return jsonResponse(
      { ok: false, code: "entry_not_open", message: giveawayMessages.notOpen },
      400,
    );
  }
  if (errors.some((error) => error.includes("closed"))) {
    return jsonResponse(
      { ok: false, code: "entry_closed", message: giveawayMessages.closed },
      400,
    );
  }
  if (status === 400) {
    return jsonResponse(
      {
        ok: false,
        code: "entry_not_accepted",
        message: errors.some((error) => error.includes("required") || error.includes("valid"))
          ? giveawayMessages.checkFields
          : giveawayMessages.notAccepted,
      },
      400,
    );
  }

  return jsonResponse(
    {
      ok: false,
      code: "delivery_failed",
      message: giveawayMessages.sendFailed,
    },
    502,
  );
}

export async function POST(request: Request): Promise<Response> {
  if (!originAllowed(request)) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_origin",
        message: giveawayMessages.sendFailed,
      },
      403,
    );
  }

  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    ?.trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return jsonResponse(
      {
        ok: false,
        code: "unsupported_media_type",
        message: giveawayMessages.checkFields,
      },
      415,
    );
  }

  if (rateLimited(request)) {
    return jsonResponse(
      {
        ok: false,
        code: "rate_limited",
        message:
          `Too many attempts. Please wait and try again, or email ${giveawayEmail}.`,
      },
      429,
    );
  }

  let payload: unknown;
  try {
    payload = await readBoundedJson(request);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return jsonResponse(
        {
          ok: false,
          code: "payload_too_large",
          message: giveawayMessages.checkFields,
        },
        413,
      );
    }
    return jsonResponse(
      {
        ok: false,
        code: "invalid_submission",
        message: giveawayMessages.checkFields,
      },
      400,
    );
  }

  const entry = validateGiveawayEntry(payload);
  if (!entry) {
    return jsonResponse(
      {
        ok: false,
        code: "invalid_submission",
        message: giveawayMessages.checkFields,
      },
      400,
    );
  }

  const target = webhookTarget();
  if (!target) {
    return jsonResponse(
      {
        ok: false,
        code: "webhook_not_configured",
        message: giveawayMessages.notConnected,
      },
      503,
    );
  }

  let webhookResponse: Response;
  try {
    webhookResponse = await fetch(target, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(entry),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(12_000),
    });
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: "delivery_failed",
        message: giveawayMessages.sendFailed,
      },
      502,
    );
  }

  const responseText = await webhookResponse.text();
  let responseBody: unknown = null;
  try {
    responseBody = responseText ? JSON.parse(responseText) : null;
  } catch {
    responseBody = null;
  }

  const accepted =
    webhookResponse.ok &&
    !(
      responseBody &&
      typeof responseBody === "object" &&
      "ok" in responseBody &&
      responseBody.ok === false
    );

  if (!accepted || webhookResponse.status >= 300) {
    return webhookFailure(webhookResponse.status, responseBody);
  }

  return jsonResponse(
    {
      ok: true,
      code: "received",
      message: giveawayMessages.receivedBody,
    },
    200,
  );
}
