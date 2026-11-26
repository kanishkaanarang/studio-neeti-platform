import { NextResponse } from "next/server";
import { services } from "@/data/services";
import { saveEnquiry } from "@/lib/enquiries";
import { notifyStudio } from "@/lib/notify";

const MAX = { name: 80, phone: 20, email: 120, eventDate: 20, city: 80, message: 1000 };

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field, bots often do.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, MAX.name);
  const phone = clean(body.phone, MAX.phone);
  const email = clean(body.email, MAX.email);
  const service = clean(body.service, 60);
  const eventDate = clean(body.eventDate, MAX.eventDate);
  const city = clean(body.city, MAX.city);
  const message = clean(body.message, MAX.message);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }

  // Accepts 10-digit Indian mobile numbers, with or without +91.
  const digits = phone.replace(/\D/g, "");
  if (!/^(91)?[6-9]\d{9}$/.test(digits)) {
    return NextResponse.json(
      { error: "Please enter a valid 10-digit mobile number." },
      { status: 400 }
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "That email address looks incorrect." }, { status: 400 });
  }

  if (eventDate) {
    // Compare as YYYY-MM-DD in India time (the server itself runs on UTC).
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    const valid =
      /^\d{4}-\d{2}-\d{2}$/.test(eventDate) && !Number.isNaN(Date.parse(eventDate));
    if (!valid || eventDate < today) {
      return NextResponse.json(
        { error: "Please choose an event date that is today or later." },
        { status: 400 }
      );
    }
  }

  if (!services.some((s) => s.slug === service)) {
    return NextResponse.json({ error: "Please choose a service." }, { status: 400 });
  }

  try {
    const enquiryId = await saveEnquiry({
      name,
      phone: digits.slice(-10),
      email,
      service,
      eventDate,
      city,
      message,
    });
    console.log("Enquiry saved", { enquiryId, service });

    // Best-effort email to the studio. A failure here must never lose or block the enquiry.
    try {
      await notifyStudio({
        enquiryId,
        name,
        phone: digits.slice(-10),
        email,
        service,
        eventDate,
        city,
        message,
      });
    } catch (mailErr) {
      console.error("Could not send notification", mailErr instanceof Error ? mailErr.name : "unknown");
    }
  } catch (err) {
    // Log only the error type, never keys or customer details.
    console.error("Could not save enquiry", err instanceof Error ? err.name : "unknown");
    return NextResponse.json(
      { error: "We could not save your enquiry. Please message us on WhatsApp instead." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
