"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";

// Same number as in page.tsx; we will centralise this later.
import { WHATSAPP_NUMBER } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full rounded-lg border border-mocha/30 bg-cream px-4 py-3 text-espresso outline-none transition focus:border-gold-deep";
const labelClass = "mb-1 block text-sm text-coffee";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [whatsappText, setWhatsappText] = useState("");
  const dateRef = useRef<HTMLInputElement>(null);

  // Set the earliest selectable date after the page loads, so it is the
  // visitor's real "today" and not the day the site was built. This updates
  // the DOM directly, which is what effects are meant for.
  useEffect(() => {
    if (dateRef.current) {
      dateRef.current.min = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(json.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      const serviceTitle =
        services.find((s) => s.slug === data.service)?.title ?? "a shoot";
      setWhatsappText(
        `Hello Studio Neeti, I am ${String(data.name)}. I just sent an enquiry for ${serviceTitle}.`
      );
      setStatus("sent");
      form.reset();
    } catch {
      setError("Could not send. Please check your connection, or message us on WhatsApp.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section id="enquire" className="bg-cream px-5 py-20">
        <div className="mx-auto max-w-xl rounded-2xl bg-espresso p-10 text-center text-cream">
          <h2 className="text-3xl text-gold">Thank you</h2>
          <p className="mt-4 text-cream/80">
            We have received your enquiry and will get back to you with a personal quotation soon.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`}
            className="mt-8 inline-block rounded-full bg-gold px-8 py-3 text-sm tracking-widest text-espresso transition hover:bg-cream"
          >
            CONTINUE ON WHATSAPP
          </a>
        </div>
      </section>
    );
  }

  return (
    <section id="enquire" className="bg-cream px-5 py-20">
      <div className="mx-auto max-w-xl">
        <p className="mb-3 text-center text-sm tracking-[0.3em] text-gold-deep">ENQUIRE</p>
        <h2 className="text-center text-3xl sm:text-5xl">Tell us about your day</h2>
        <p className="mt-4 text-center text-mocha">
          Share a few details and we will send you a personal quotation.
        </p>

        <form onSubmit={onSubmit} className="mt-10 space-y-5">
          <div>
            <label htmlFor="name" className={labelClass}>Your name *</label>
            <input id="name" name="name" required maxLength={80} autoComplete="name" className={fieldClass} />
          </div>

          <div>
            <label htmlFor="phone" className={labelClass}>Mobile number *</label>
            <input id="phone" name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="98XXXXXXXX" className={fieldClass} />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>Email (optional)</label>
            <input id="email" name="email" type="email" maxLength={120} autoComplete="email" className={fieldClass} />
          </div>

          <div>
            <label htmlFor="service" className={labelClass}>What do you need? *</label>
            <select id="service" name="service" required defaultValue="" className={fieldClass}>
              <option value="" disabled>Choose a service</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>{s.title}</option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="eventDate" className={labelClass}>Event date (if known)</label>
              <input id="eventDate" name="eventDate" type="date" ref={dateRef} className={fieldClass} />
            </div>
            <div>
              <label htmlFor="city" className={labelClass}>City</label>
              <input id="city" name="city" maxLength={80} className={fieldClass} />
            </div>
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>Anything else we should know?</label>
            <textarea id="message" name="message" rows={4} maxLength={1000} className={fieldClass} />
          </div>

          {/* Honeypot: hidden from people, bots tend to fill it in */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          {status === "error" && (
            <p role="alert" className="text-sm text-red-800">{error}</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-espresso px-8 py-3 text-sm tracking-widest text-gold transition hover:bg-coffee disabled:opacity-60"
          >
            {status === "sending" ? "SENDING..." : "SEND ENQUIRY"}
          </button>
        </form>
      </div>
    </section>
  );
}
