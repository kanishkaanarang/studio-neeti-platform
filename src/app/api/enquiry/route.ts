import { NextResponse } from "next/server";
import { services } from "@/data/services";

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

  // TODO: save to an AWS database. For now we only log non-sensitive details.
  console.log("New enquiry", { name, service, eventDate, city, messageLength: message.length });

  return NextResponse.json({ ok: true });
}
