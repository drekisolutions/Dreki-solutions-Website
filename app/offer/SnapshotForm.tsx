"use client";

import { useRef, useState, type FormEvent } from "react";
import { fields, validateFields, type Errors } from "../../lib/snapshot/validation";
import { trackMetaConversion } from "../meta-pixel";

const invalid = "Please check every required field and try again.";
const unavailable = "We could not send your request. Your details are still here. Please try again or email brett@dreki-solutions.ai.";
const limited = "Too many attempts. Please wait 10 minutes or email brett@dreki-solutions.ai.";

export default function SnapshotForm() {
  const [state, setState] = useState<"idle" | "sending" | "error" | "success">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const started = useRef<number | null>(null);
  const locked = useRef(false);
  const previous = useRef<{ fields: string; id: string } | null>(null);
  const sending = state === "sending";

  function fail(text: string) {
    setMessage(text);
    setState("error");
    requestAnimationFrame(() => document.getElementById("snapshot-errors")?.focus());
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const data = new FormData(event.currentTarget);
    const values = { ...Object.fromEntries(data), termsAccepted: data.has("termsAccepted") };
    const result = validateFields(values);
    setErrors(result.errors);
    if (Object.keys(result.errors).length) return fail(invalid);
    const encoded = JSON.stringify(values);
    locked.current = true;
    setState("sending");
    try {
      if (previous.current?.fields !== encoded) {
        previous.current = { fields: encoded, id: crypto.randomUUID() };
      }
      const response = await fetch("/api/snapshot-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values, submissionId: previous.current.id,
          elapsedMs: started.current === null ? 0 : Date.now() - started.current,
          source: window.location.pathname,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) return fail(response.status === 429 ? limited : response.status === 400 ? invalid : unavailable);
      if ((await response.json())?.ok !== true) return fail(unavailable);
      setState("success");
      trackMetaConversion("Lead", "Free snapshot request", previous.current.id);
    } catch {
      fail(unavailable);
    } finally {
      locked.current = false;
    }
  }

  if (state === "success") return <div className="tile" role="status" tabIndex={-1} ref={node => node?.focus()}>
    <h3>Your snapshot request is in.</h3>
    <p>Your request has been sent to Brett at Dreki. He will follow up by email about your free digital presence snapshot. No appointment has been booked.</p>
  </div>;

  return <form method="post" action="/api/snapshot-requests" noValidate className="tile" onSubmit={send} onFocus={() => { started.current ??= Date.now(); }}>
    {state === "error" && <div id="snapshot-errors" role="alert" tabIndex={-1}>
      <p>{message}</p>
      {Object.entries(errors).map(([name,error]) =>
        <a key={name} href={"#field-"+name}>{fields.find(f => f[0] === name)?.[1] ?? "Terms"}: {error}</a>)}
    </div>}
    <p className="fine">Required fields are marked. Phone and website are optional.</p>
    <fieldset disabled={sending}>
      {fields.map(([name,label,type,autoComplete,maxLength,required]) => {
        const props = {
          id:"field-"+name, name, autoComplete, maxLength, required,
          "aria-invalid": errors[name] ? true : undefined,
          "aria-describedby": errors[name] ? "error-"+name : undefined,
        };
        return <div className={type === "textarea" ? "wide" : undefined} key={name}>
          <label htmlFor={props.id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
          {type === "textarea" ? <textarea {...props} rows={4} /> : <input {...props} type={type} />}
          {errors[name] && <small id={"error-"+name}>{errors[name]}</small>}
        </div>;
      })}
      <label className="trap" aria-hidden="true">Leave this empty
        <input name="company_url_confirm" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="wide">
        <div className="agreement">
          <input id="field-termsAccepted" name="termsAccepted" type="checkbox" required
            aria-invalid={errors.termsAccepted ? true : undefined}
            aria-describedby={errors.termsAccepted ? "error-termsAccepted" : undefined} />
          <label htmlFor="field-termsAccepted">I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer">Terms</a> and <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. <span aria-hidden="true">*</span></label>
        </div>
        {errors.termsAccepted && <small id="error-termsAccepted">{errors.termsAccepted}</small>}
      </div>
      <button className="request wide" type="submit" disabled={sending}>{sending ? "Sending your request..." : "Request my free snapshot"}</button>
    </fieldset>
    <p className="fine">Free to request. No purchase required.</p>
  </form>;
}
