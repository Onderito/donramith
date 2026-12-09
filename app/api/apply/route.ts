import { isValidPhoneNumber } from "libphonenumber-js";

const labels = {
  status: "Status", firstName: "First name", lastName: "Last name", email: "Email", phone: "Phone / WhatsApp", instagram: "Instagram",
  country: "Country", city: "City", occupation: "Occupation", outcome: "#1 outcome in 90 days", challenge: "Main thing holding him back",
  tried: "Already tried", importance: "Importance", readiness: "Ready to start", investment: "Investment ($3,000+)",
} as const;
const fields = Object.keys(labels) as (keyof typeof labels)[];
const contactFields = ["firstName", "lastName", "email", "phone", "country", "city", "occupation"] as const;
const requiredFields = ["firstName", "lastName", "email", "phone", "country", "city", "occupation", "outcome", "challenge", "tried", "importance"] as const;
const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c] || c));
const isValidEmail = (value: string) => {
  const email = value.trim();
  const [local, domain, ...extra] = email.split("@");
  return email.length <= 254 && !extra.length && Boolean(local && domain) && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..") && /^[^\s@]+\.[^\s@]{2,}$/.test(domain);
};

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const partial = body.status === "NOT FINISHED";
    const needed = partial ? contactFields : requiredFields;
    if (needed.some(field => typeof body[field] !== "string" || !(body[field] as string).trim())) return Response.json({ error: "Please complete every required answer." }, { status: 400 });
    if (!isValidEmail(String(body.email))) return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (!isValidPhoneNumber(String(body.phone))) return Response.json({ error: "Please enter a valid international phone number." }, { status: 400 });
    const key = process.env.RESEND_API_KEY;
    if (!key) return Response.json({ error: "Email delivery is not configured yet. Add a Resend API key before testing submissions." }, { status: 503 });
    const status = partial ? "NOT FINISHED" : body.status === "QUALIFIED" ? "QUALIFIED" : "NOT YET";
    const html = fields.map(field => `<p><strong>${labels[field]}</strong><br>${escape(String(field === "status" ? status : body[field] || "Not provided"))}</p>`).join("");
    const sent = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: process.env.COACHING_FROM_EMAIL || "Don Ramith <onboarding@resend.dev>", to: [process.env.COACHING_TO_EMAIL || "ulas.onder@outlook.fr"], reply_to: body.email, subject: `[${status}] New application: ${body.firstName} ${body.lastName} (${String(body.email).trim().toLowerCase()})`, html }) });
    if (!sent.ok) {
      const resendError = await sent.json().catch(() => null) as { message?: string; name?: string } | null;
      const detail = resendError?.message || "The application could not be delivered.";
      console.error("Resend rejected the coaching application:", resendError ?? sent.statusText);
      return Response.json(
        { error: process.env.NODE_ENV === "development" ? `Resend: ${detail}` : "The application could not be delivered." },
        { status: 502 },
      );
    }
    return Response.json({ ok: true, delivered: true });
  } catch { return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 }); }
}
