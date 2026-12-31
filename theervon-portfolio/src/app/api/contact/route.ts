import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

const hits = new Map<string, number[]>();
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "anon";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests. Please try again in a few minutes" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot: bots fill this hidden field

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields" }, { status: 422 });
  const d = parsed.data;

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Theervon <onboarding@resend.dev>";
  if (!key || !to) { console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL"); return NextResponse.json({ error: "Email service is not configured yet" }, { status: 500 }); }

  const send = (p: object) => fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(p) });
  const r = await send({
    from, to: [to], reply_to: d.email, subject: `New enquiry: ${d.projectType} from ${d.name}`,
    html: `<h2>New enquiry</h2><p><b>Name:</b> ${esc(d.name)}<br><b>Email:</b> ${esc(d.email)}<br><b>Phone:</b> ${esc(d.phone || "-")}<br><b>Company:</b> ${esc(d.company || "-")}<br><b>Type:</b> ${esc(d.projectType)}<br><b>Budget:</b> ${esc(d.budget || "-")}</p><p>${esc(d.message).replace(/\n/g, "<br>")}</p>`,
  });
  if (!r.ok) { console.error("Resend error", await r.text()); return NextResponse.json({ error: "Could not send your enquiry" }, { status: 502 }); }
  await send({ from, to: [d.email], subject: "We received your enquiry | Theervon", html: `<p>Hi ${esc(d.name)},</p><p>Thanks for contacting Theervon. We received your ${esc(d.projectType.toLowerCase())} enquiry.</p><p>Theervon<br>Ideas into Digital Reality.</p>` }).catch(() => {});
  return NextResponse.json({ ok: true });
}
