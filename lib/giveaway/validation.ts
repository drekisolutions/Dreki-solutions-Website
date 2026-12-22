export const GIVEAWAY_SOURCE = "food-makers-giveaway-page" as const;

const LIMITS = {
  owner_name: 200,
  business_name: 200,
  email: 254,
  website_or_instagram: 300,
  product_category: 200,
  biggest_marketing_goal: 2000,
  company_website_confirm: 200,
  utm: 100,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export type GiveawayEntry = {
  owner_name: string;
  business_name: string;
  email: string;
  website_or_instagram: string;
  product_category: string;
  biggest_marketing_goal: string;
  case_study_consent: true;
  rules_accepted: true;
  company_website_confirm: string;
  source: typeof GIVEAWAY_SOURCE;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredText(value: unknown, maximum: number): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.normalize("NFKC").replace(/\s+/gu, " ").trim();
  if (
    !normalized ||
    normalized.length > maximum ||
    /[\u0000-\u001f\u007f]/u.test(normalized)
  ) {
    return null;
  }
  return normalized;
}

function optionalTag(value: unknown): string {
  if (typeof value !== "string") return "";
  const normalized = value.normalize("NFKC").replace(/\s+/gu, " ").trim();
  if (
    !normalized ||
    normalized.length > LIMITS.utm ||
    /[\u0000-\u001f\u007f]/u.test(normalized)
  ) {
    return "";
  }
  return normalized;
}

function honeypotValue(value: unknown): string | null {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") return null;
  const normalized = value.normalize("NFKC").replace(/\s+/gu, " ").trim();
  if (
    normalized.length > LIMITS.company_website_confirm ||
    /[\u0000-\u001f\u007f]/u.test(normalized)
  ) {
    return null;
  }
  return normalized;
}

export function validateGiveawayEntry(input: unknown): GiveawayEntry | null {
  if (!isRecord(input)) return null;

  const owner_name = requiredText(input.owner_name, LIMITS.owner_name);
  const business_name = requiredText(input.business_name, LIMITS.business_name);
  const email = requiredText(input.email, LIMITS.email)?.toLowerCase() ?? null;
  const website_or_instagram = requiredText(
    input.website_or_instagram,
    LIMITS.website_or_instagram,
  );
  const product_category = requiredText(
    input.product_category,
    LIMITS.product_category,
  );
  const biggest_marketing_goal = requiredText(
    input.biggest_marketing_goal,
    LIMITS.biggest_marketing_goal,
  );
  const company_website_confirm = honeypotValue(input.company_website_confirm);

  if (
    !owner_name ||
    !business_name ||
    !email ||
    !EMAIL_PATTERN.test(email) ||
    !website_or_instagram ||
    !product_category ||
    !biggest_marketing_goal ||
    company_website_confirm === null ||
    input.case_study_consent !== true ||
    input.rules_accepted !== true
  ) {
    return null;
  }

  return {
    owner_name,
    business_name,
    email,
    website_or_instagram,
    product_category,
    biggest_marketing_goal,
    case_study_consent: true,
    rules_accepted: true,
    company_website_confirm,
    source: GIVEAWAY_SOURCE,
    utm_source: optionalTag(input.utm_source),
    utm_medium: optionalTag(input.utm_medium),
    utm_campaign: optionalTag(input.utm_campaign),
  };
}
