"use client";

import { useEffect, useRef, useState } from "react";
import { company, mailUrl, whatsappUrl } from "@/lib/company";
import { products, services } from "@/lib/content";
import { buildEnquiry } from "@/lib/enquiry";

const options = [...products, ...services.slice(1, 3).map((s) => s.title), "Something else"];
const steps = ["Product", "Details", "Send"];

export default function QuoteBuilder() {
  const [step, setStep] = useState(0);
  const [product, setProduct] = useState("");
  const [status, setStatus] = useState("");
  const form = useRef(null);

  useEffect(() => {
    const onQuote = (e) => {
      setProduct(e.detail);
      setStep(1);
      setStatus("");
    };
    window.addEventListener("quote", onQuote);
    return () => window.removeEventListener("quote", onQuote);
  }, []);

  // True when every field in the current step is filled in.
  const stepIsValid = () =>
    [...form.current.querySelectorAll("fieldset")[step].elements].every((field) => field.reportValidity());

  function next() {
    if (stepIsValid()) setStep(step + 1);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (step < 2) return next();
    const channel = e.nativeEvent.submitter?.value || "email";
    const { subject, body } = buildEnquiry({ ...Object.fromEntries(new FormData(form.current)), product });

    if (channel === "whatsapp") {
      window.open(whatsappUrl(body), "_blank", "noopener,noreferrer");
      setStatus("Almost done: press send in WhatsApp. If it did not open, use “Copy message”.");
    } else if (channel === "email") {
      window.location.href = mailUrl(subject, body);
      setStatus("Almost done: press send in your email app. If nothing opened, use “Copy message”.");
    } else {
      try {
        await navigator.clipboard.writeText(body);
        setStatus(`Copied. Paste it into an email to ${company.email}.`);
      } catch {
        setStatus(`Copying was blocked. Please email ${company.email} or call ${company.phoneDisplay}.`);
      }
    }
  }

  return (
    <form ref={form} className="builder" onSubmit={handleSubmit} onChange={() => status && setStatus("")}>
      <h3>Build your quote</h3>
      <ol className="steps">
        {steps.map((name, i) => (
          <li key={name} className={i <= step ? "on" : ""} aria-current={i === step ? "step" : undefined}>{name}</li>
        ))}
      </ol>

      <fieldset hidden={step !== 0}>
        <legend>What do you need?</legend>
        <div className="choices">
          {options.map((name) => (
            <label key={name}>
              <input type="radio" name="choice" required checked={product === name} onChange={() => setProduct(name)} />
              <span>{name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset hidden={step !== 1}>
        <legend>Tell us about {product || "the job"}</legend>
        <label>Quantity (optional)<input name="quantity" /></label>
        <label>Size, colour and other details<textarea name="message" rows="5" required /></label>
      </fieldset>

      <fieldset hidden={step !== 2}>
        <legend>How do we reach you?</legend>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Business name (optional)<input name="business" autoComplete="organization" /></label>
        <label>Your phone or email<input name="reply" required /></label>
      </fieldset>

      <div className="actions">
        {step > 0 && <button key="back" type="button" className="btn btn-line" onClick={() => setStep(step - 1)}>Back</button>}
        {step < 2 ? (
          <button key="next" type="button" className="btn btn-red" onClick={next}>Next step</button>
        ) : (
          <>
            {company.whatsapp && <button key="wa" className="btn btn-red" value="whatsapp">Send on WhatsApp</button>}
            <button key="mail" className="btn btn-blue" value="email">Send by email</button>
            <button key="copy" className="btn btn-line" value="copy">Copy message</button>
          </>
        )}
      </div>
      <p className="status" role="status">{status}</p>
      <p className="fine">This website does not send or store your details. You send the message from your own app.</p>
    </form>
  );
}
