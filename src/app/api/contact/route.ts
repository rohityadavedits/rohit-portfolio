import { Resend } from "resend";
import { portfolioContactEmail } from "@/lib/contact";
import { validateContact } from "@/lib/contact-validation";

const hour = 60 * 60 * 1000;
const hourlyLimit = { expiresAt: 0, total: 0, emails: new Map<string, number>() };

function reserveSend(email: string) {
  const now = Date.now();
  if (now >= hourlyLimit.expiresAt) {
    hourlyLimit.expiresAt = (Math.floor(now / hour) + 1) * hour;
    hourlyLimit.total = 0;
    hourlyLimit.emails.clear();
  }

  const key = email.toLowerCase();
  const count = hourlyLimit.emails.get(key) ?? 0;
  if (hourlyLimit.total >= 40 || count >= 3) {
    return Math.ceil((hourlyLimit.expiresAt - now) / 1000);
  }

  hourlyLimit.total++;
  hourlyLimit.emails.set(key, count + 1);
  return 0;
}

export async function POST(request: Request) {
  const origin = URL.parse(request.headers.get("origin") ?? "");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || origin.host !== host || request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Open the contact form on the portfolio and try again." }, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ error: "Send the message using the contact form." }, { status: 415 });
  }

  const reader = request.body?.getReader();
  if (!reader) return Response.json({ error: "Enter your contact details and message." }, { status: 400 });

  const decoder = new TextDecoder();
  let raw = "";
  let bytes = 0;
  let input: unknown;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 16_384) {
        await reader.cancel();
        return Response.json({ error: "Shorten your message and try again." }, { status: 413 });
      }
      raw += decoder.decode(value, { stream: true });
    }
    input = JSON.parse(raw + decoder.decode());
  } catch {
    return Response.json({ error: "Couldn’t read the message." }, { status: 400 });
  }

  const result = validateContact(input);
  if (!result.success) {
    return Response.json({ error: "Check your contact details and message.", fieldErrors: result.fieldErrors }, { status: 400 });
  }
  const { name, email, phone, message, website } = result.data;
  if (website) return Response.json({ ok: true });

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  const unavailable = () => Response.json({ error: "The message couldn’t be sent. Please try again later." }, { status: 503 });
  if (!key || !from) return unavailable();

  const retryAfter = reserveSend(email);
  if (retryAfter) {
    return Response.json(
      { error: "Too many messages were sent recently. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  try {
    const { error } = await new Resend(key).emails.send({
      from,
      to: portfolioContactEmail,
      replyTo: email,
      subject: "New message from your portfolio",
      text: [`From: ${name} <${email}>`, ...(phone ? [`Phone: ${phone}`] : []), "", message].join("\n"),
    });
    if (!error) return Response.json({ ok: true });
    console.error("Resend rejected a portfolio message.", error.name);
  } catch (error) {
    console.error("Portfolio message could not be sent.", error instanceof Error ? error.name : "UnknownError");
  }
  return unavailable();
}
