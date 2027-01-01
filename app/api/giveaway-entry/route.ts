import { giveawayMessages } from "../../../lib/giveaway/content.ts";

// Permanently closed. Do not collect data or forward archived-form requests.
export async function POST(_request: Request): Promise<Response> {
  return new Response(JSON.stringify({
    ok: false,
    code: "entry_closed",
    message: giveawayMessages.closed,
  }), {
    status: 410,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
