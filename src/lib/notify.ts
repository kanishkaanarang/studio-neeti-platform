import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import { services } from "@/data/services";

export type NotifyInput = {
  enquiryId: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  eventDate: string;
  city: string;
  message: string;
};

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("EmailTimeout")), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

export async function notifyStudio(e: NotifyInput): Promise<void> {
  const address = process.env.STUDIO_NOTIFY_EMAIL;
  const region = process.env.STUDIO_AWS_REGION;
  const accessKeyId = process.env.STUDIO_AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.STUDIO_AWS_SECRET_ACCESS_KEY;

  if (!address || !region || !accessKeyId || !secretAccessKey) {
    console.warn("Notification skipped: not configured");
    return;
  }

  const serviceTitle = services.find((s) => s.slug === e.service)?.title ?? e.service;
  const received = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

  const text = [
    "You have a new enquiry on the Studio Neeti website.",
    "",
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    `WhatsApp: https://wa.me/91${e.phone}`,
    `Email: ${e.email || "-"}`,
    `Service: ${serviceTitle}`,
    `Event date: ${e.eventDate || "-"}`,
    `City: ${e.city || "-"}`,
    `Message: ${e.message || "-"}`,
    "",
    `Received: ${received} (IST)`,
    `Reference: ${e.enquiryId}`,
  ].join("\n");

  const client = new SESv2Client({
    region,
    credentials: { accessKeyId, secretAccessKey },
  });

  await withTimeout(
    client.send(
      new SendEmailCommand({
        FromEmailAddress: address,
        Destination: { ToAddresses: [address] },
        ReplyToAddresses: e.email ? [e.email] : undefined,
        Content: {
          Simple: {
            Subject: {
              Data: `New enquiry: ${oneLine(e.name)} (${serviceTitle})`,
              Charset: "UTF-8",
            },
            Body: { Text: { Data: text, Charset: "UTF-8" } },
          },
        },
      })
    ),
    5000
  );
}
