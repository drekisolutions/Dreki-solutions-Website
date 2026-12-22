export const fields = [
  ["firstName", "First name", "text", "given-name", 80, true],
  ["lastName", "Last name", "text", "family-name", 80, true],
  ["email", "Work email", "email", "email", 254, true],
  ["company", "Company name", "text", "organization", 160, true],
  ["website", "Company website", "url", "url", 200, false],
  ["phone", "Phone number", "tel", "tel", 40, false],
  ["bottleneck", "What would you like us to look at in your business?", "textarea", "off", 1000, false],
] as const;

type Field = typeof fields[number][0];
export type Errors = Partial<Record<Field | "termsAccepted", string>>;
export type Snapshot = Record<Field, string> & { submissionId: string; termsAccepted: true };

function validWebsite(value: string) {
  if (!/^https?:\/\/[^\s/\\?#]+(?:[/?#][^\s]*)?$/i.test(value)) return false;
  try {
    return Boolean(new URL(value).hostname);
  } catch {
    return false;
  }
}

export function validateFields(raw: Record<string, unknown>) {
  const errors: Errors = {};
  const values = {} as Record<Field, string>;
  for (const [name, , , , limit, required] of fields) {
    const input = raw[name] === undefined ? "" : raw[name];
    const text = typeof input === "string" ? input : "";
    const value = text.trim();
    values[name] = value;
    const singleLine = name === "bottleneck" ? text.replace(/[\r\n\t]/g, "") : text;
    if (typeof input !== "string" || /\p{Cc}/u.test(singleLine)) {
      errors[name] = "Please check this field.";
    } else if (required && !value) {
      errors[name] = "Please fill in this field.";
    } else if (text.length > limit) {
      errors[name] = "Use no more than " + limit + " characters.";
    } else if (name === "email" && (!/^[a-z0-9.!#$%&'*+/=?^_{}|~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(value) || /^\.|\.\.|\.@/.test(value))) {
      errors.email = "Please enter a valid email address.";
    } else if (name === "website" && value && !validWebsite(value)) {
      errors.website = "Please enter a full website address, starting with https://.";
    } else if (name === "phone" && value &&
      (!/^\+?[\d\s().-]+$/.test(value) || !/^\d{10,15}$/.test(value.replace(/\D/g, "")))) {
      errors.phone = "Please enter a phone number with 10 to 15 digits.";
    }
  }
  if (raw.termsAccepted !== true) {
    errors.termsAccepted = "Please agree to the Terms and Privacy Policy to send your request.";
  }
  return { values, errors };
}

export function validateSnapshotRequest(input: unknown): Snapshot | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  const { submissionId, elapsedMs } = raw;
  if (raw.company_url_confirm !== "" ||
      typeof submissionId !== "string" ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(submissionId) ||
      typeof elapsedMs !== "number" || !Number.isFinite(elapsedMs) || elapsedMs < 2000) return null;
  const { values, errors } = validateFields(raw);
  return Object.keys(errors).length ? null : { ...values, submissionId, termsAccepted: true };
}
