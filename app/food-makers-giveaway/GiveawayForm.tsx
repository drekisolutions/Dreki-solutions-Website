"use client";

import { useRef, useState, type FormEvent } from "react";
import { giveawayEmail, giveawayMessages } from "@/lib/giveaway/content";
import { trackMetaConversion } from "../meta-pixel";
import styles from "./giveaway.module.css";

type FieldName =
  | "owner_name"
  | "business_name"
  | "email"
  | "website_or_instagram"
  | "product_category"
  | "biggest_marketing_goal"
  | "case_study_consent"
  | "rules_accepted";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

const LIMITS: Record<Exclude<FieldName, "case_study_consent" | "rules_accepted">, number> = {
  owner_name: 200,
  business_name: 200,
  email: 254,
  website_or_instagram: 300,
  product_category: 200,
  biggest_marketing_goal: 2000,
};

function textValue(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function fieldErrors(form: FormData): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const required: Array<[Exclude<FieldName, "case_study_consent" | "rules_accepted">, string]> = [
    ["owner_name", "Enter your name."],
    ["business_name", "Enter the brand or business name."],
    ["email", "Enter a valid work email."],
    ["website_or_instagram", "Enter a website or Instagram URL."],
    ["product_category", "Say what you make."],
    ["biggest_marketing_goal", "Say what you want to fix in 2027."],
  ];

  for (const [name, message] of required) {
    const value = textValue(form, name);
    if (!value) errors[name] = message;
    else if (value.length > LIMITS[name]) errors[name] = "Shorten this answer.";
  }

  const email = textValue(form, "email");
  if (email && !EMAIL_PATTERN.test(email)) errors.email = "Enter a valid work email.";
  if (form.get("case_study_consent") !== "on") {
    errors.case_study_consent = "This agreement is required to be considered.";
  }
  if (form.get("rules_accepted") !== "on") {
    errors.rules_accepted = "Agree to the giveaway rules to enter.";
  }
  return errors;
}

function campaignTags() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
  };
}

export default function GiveawayForm() {
  const statusRef = useRef<HTMLDivElement>(null);
  const locked = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;

    const form = event.currentTarget;
    const nextErrors = fieldErrors(new FormData(form));
    setErrors(nextErrors);
    const firstInvalidName = Object.keys(nextErrors)[0];
    if (firstInvalidName) {
      setStatus("error");
      setMessage("Check the highlighted fields and try again.");
      form.querySelector<HTMLElement>(`[name="${firstInvalidName}"]`)?.focus();
      return;
    }

    locked.current = true;
    setStatus("sending");
    setMessage("");
    const values = new FormData(form);

    try {
      const response = await fetch("/api/giveaway-entry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          owner_name: textValue(values, "owner_name"),
          business_name: textValue(values, "business_name"),
          email: textValue(values, "email"),
          website_or_instagram: textValue(values, "website_or_instagram"),
          product_category: textValue(values, "product_category"),
          biggest_marketing_goal: textValue(values, "biggest_marketing_goal"),
          case_study_consent: values.get("case_study_consent") === "on",
          rules_accepted: values.get("rules_accepted") === "on",
          company_website_confirm: textValue(values, "company_website_confirm"),
          ...campaignTags(),
        }),
        signal: AbortSignal.timeout(15_000),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || result.ok !== true) {
        throw new Error(result.message || giveawayMessages.sendFailed);
      }
      setStatus("success");
      trackMetaConversion("CompleteRegistration", "Food makers giveaway entry");
      setMessage(result.message || giveawayMessages.receivedBody);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.message
          ? error.message
          : giveawayMessages.sendFailed,
      );
    } finally {
      locked.current = false;
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  if (status === "success") {
    return (
      <section id="giveaway-entry" className={styles.formSection} aria-labelledby="giveaway-form-title">
        <div ref={statusRef} tabIndex={-1} role="status" className={`tile ${styles.success}`}>
          <p className="kicker">Entry received</p>
          <h2 id="giveaway-form-title">{giveawayMessages.receivedTitle}</h2>
          <p>{message}</p>
          <p>
            Questions: <a href={`mailto:${giveawayEmail}`}>{giveawayEmail}</a>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="giveaway-entry" className={styles.formSection} aria-labelledby="giveaway-form-title">
      <div className={styles.formHeading}>
        <h2 id="giveaway-form-title">Enter the giveaway</h2>
        <p className={styles.intro}>All fields are required. No purchase necessary to enter.</p>
      </div>
      <form className="tile" onSubmit={submit} noValidate>
        <fieldset className={styles.fields} disabled={status === "sending"}>
          <legend className={styles.trap}>Giveaway entry</legend>
          <div className={styles.grid}>
            <label className={styles.span}>
              Your Name
              <input
                name="owner_name"
                autoComplete="name"
                maxLength={LIMITS.owner_name}
                required
                aria-invalid={Boolean(errors.owner_name)}
                aria-describedby={errors.owner_name ? "owner_name-error" : undefined}
              />
              {errors.owner_name && <span id="owner_name-error" className={styles.fieldError}>{errors.owner_name}</span>}
            </label>
            <label className={styles.span}>
              Brand / Business Name
              <input
                name="business_name"
                autoComplete="organization"
                maxLength={LIMITS.business_name}
                required
                aria-invalid={Boolean(errors.business_name)}
                aria-describedby={errors.business_name ? "business_name-error" : undefined}
              />
              {errors.business_name && <span id="business_name-error" className={styles.fieldError}>{errors.business_name}</span>}
            </label>
            <label>
              Work Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                maxLength={LIMITS.email}
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && <span id="email-error" className={styles.fieldError}>{errors.email}</span>}
            </label>
            <label>
              Website or Instagram URL
              <input
                name="website_or_instagram"
                type="text"
                autoComplete="url"
                inputMode="url"
                maxLength={LIMITS.website_or_instagram}
                required
                aria-invalid={Boolean(errors.website_or_instagram)}
                aria-describedby={errors.website_or_instagram ? "website_or_instagram-error" : undefined}
              />
              {errors.website_or_instagram && (
                <span id="website_or_instagram-error" className={styles.fieldError}>{errors.website_or_instagram}</span>
              )}
            </label>
            <label className={styles.span}>
              What you make
              <input
                name="product_category"
                maxLength={LIMITS.product_category}
                required
                aria-invalid={Boolean(errors.product_category)}
                aria-describedby={errors.product_category ? "product_category-error" : undefined}
              />
              {errors.product_category && (
                <span id="product_category-error" className={styles.fieldError}>{errors.product_category}</span>
              )}
            </label>
          </div>
          <label className={styles.goal}>
            What you want to fix in 2027
            <textarea
              name="biggest_marketing_goal"
              maxLength={LIMITS.biggest_marketing_goal}
              required
              rows={5}
              aria-invalid={Boolean(errors.biggest_marketing_goal)}
              aria-describedby={errors.biggest_marketing_goal ? "biggest_marketing_goal-error" : undefined}
            />
            {errors.biggest_marketing_goal && (
              <span id="biggest_marketing_goal-error" className={styles.fieldError}>{errors.biggest_marketing_goal}</span>
            )}
          </label>
          <input name="company_website_confirm" type="hidden" defaultValue="" autoComplete="off" />
          <label className={styles.consent}>
            <input
              name="case_study_consent"
              type="checkbox"
              required
              aria-invalid={Boolean(errors.case_study_consent)}
              aria-describedby={errors.case_study_consent ? "case_study_consent-error" : undefined}
            />
            <span>
              I am willing to sign a written agreement for a full video case study, metrics access, and warm referrals if I am selected.
              {errors.case_study_consent && (
                <span id="case_study_consent-error" className={styles.fieldError}> {errors.case_study_consent}</span>
              )}
            </span>
          </label>
          <label className={styles.consent}>
            <input
              name="rules_accepted"
              type="checkbox"
              required
              aria-invalid={Boolean(errors.rules_accepted)}
              aria-describedby={errors.rules_accepted ? "rules_accepted-error" : undefined}
            />
            <span>
              I agree to the <a href="#giveaway-rules">giveaway rules</a>.
              {errors.rules_accepted && (
                <span id="rules_accepted-error" className={styles.fieldError}> {errors.rules_accepted}</span>
              )}
            </span>
          </label>
          <button className="request" type="submit" aria-busy={status === "sending"}>
            {status === "sending" ? "Sending your entry..." : "Enter the giveaway"}
          </button>
        </fieldset>
        {status === "error" && message && (
          <div ref={statusRef} tabIndex={-1} role="alert" className={styles.error}>
            {message}{" "}
            <a href={`mailto:${giveawayEmail}?subject=New%20Year%20New%20Marketing%20Giveaway%20entry`}>Email Dreki</a>
          </div>
        )}
        <noscript>
          <p>Enable JavaScript to submit this form, or email {giveawayEmail}.</p>
        </noscript>
      </form>
    </section>
  );
}
