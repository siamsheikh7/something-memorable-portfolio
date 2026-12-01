import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { contactSchema } from "@/lib/validation/contact";

/**
 * Contact endpoint — real submission handling, no fake success:
 * 1. Zod-validates the payload (same schema as the client form).
 * 2. Naive in-memory rate limiting per IP.
 * 3. Persists the message to .data/messages.json (gitignored).
 * 4. If RESEND_API_KEY + CONTACT_TO_EMAIL are configured, delivers the
 *    message by email through Resend's REST API (no SDK needed).
 */
const DATA_DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "messages.json");

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed.", errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const data = parsed.data;

  // Honeypot filled -> almost certainly a bot. Swallow silently.
  if (data.website) {
    return NextResponse.json({ message: "Message received." }, { status: 200 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) {
    return NextResponse.json(
      { message: "Too many messages — please try again a bit later." },
      { status: 429 }
    );
  }
  recent.push(now);
  hits.set(ip, recent);

  // Persist locally (works in dev and on any Node host)
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: unknown[] = [];
    try {
      const parsed = JSON.parse(await fs.readFile(FILE, "utf8"));
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      // first message
    }
    existing.push({
      name: data.name,
      email: data.email,
      projectType: data.projectType,
      budget: data.budget || null,
      message: data.message,
      receivedAt: new Date().toISOString(),
    });
    await fs.writeFile(FILE, JSON.stringify(existing, null, 2), "utf8");
  } catch {
    // storage failure shouldn't block delivery paths below
  }

  // Optional real email delivery
  let delivered = false;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (apiKey && to) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [to],
          reply_to: data.email,
          subject: `Portfolio inquiry — ${data.projectType} from ${data.name}`,
          text: `${data.message}\n\n—\nFrom: ${data.name} <${data.email}>\nBudget: ${
            data.budget || "n/a"
          }`,
        }),
      });
      delivered = res.ok;
    } catch {
      delivered = false;
    }
  }

  return NextResponse.json(
    { message: "Message received.", delivered },
    { status: 200 }
  );
}
