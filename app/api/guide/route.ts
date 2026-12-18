import { resolve4, resolveMx } from "node:dns/promises";

// Unlocks the free guide: checks the email, saves it, then sets the cookie that app/guide/page.tsx looks for.
const unlocked = { name: "guide", days: 365 };

const looksValid = (email: string) => {
  const [local, domain, ...extra] = email.split("@");
  return email.length <= 254 && !extra.length && Boolean(local && domain) && !/[\s<>"'&]/.test(email) && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..") && /^[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(domain);
};

// False only when the domain surely can't get email. If the check itself fails, let him in.
const canGetEmail = async (domain: string) => {
  const missing = (error: unknown) => ["ENOTFOUND", "ENODATA"].includes((error as { code?: string }).code || "");
  const check = resolveMx(domain).then(() => true, async error => !missing(error) || resolve4(domain).then(() => true, second => !missing(second)));
  return Promise.race([check, new Promise<boolean>(done => setTimeout(() => done(true), 2500))]);
};

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const email = String(body.email || "").trim().toLowerCase();
    if (!looksValid(email) || !await canGetEmail(email.split("@")[1])) return Response.json({ error: "That email doesn’t look right. Can you check it?" }, { status: 400 });

    const key = process.env.RESEND_API_KEY;
    const to = process.env.COACHING_TO_EMAIL;
    if (!key) return Response.json({ error: "This isn’t working right now. Please try again later." }, { status: 503 });
    const emails = process.env.RESEND_API_URL || "https://api.resend.com/emails";
    const send = (url: string, data: object) => fetch(url, { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(data) })
      .then(async answer => { if (!answer.ok) console.error("Guide: Resend refused", url, answer.status, await answer.text()); return answer.ok; }, error => { console.error("Guide: Resend not reached", url, error); return false; });
    const source = body.source === "dm" ? "Instagram DM" : "Website";
    // Two copies: the contact list in Resend, and a short email to the owner. One of them has to work.
    const [listed, mailed] = await Promise.all([
      send(emails.replace(/\/emails$/, "/contacts"), { email, unsubscribed: false }),
      to ? send(emails, { from: process.env.COACHING_FROM_EMAIL || "Don Ramith <onboarding@resend.dev>", to: [to], reply_to: email, subject: `[FREE GUIDE] New reader: ${email}`, text: `Email: ${email}\nCame from: ${source}\nHe agreed to get more freebies by email.` }) : false,
    ]);
    if (!listed && !mailed) return Response.json({ error: "Something went wrong. Please try again." }, { status: 502 });

    const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
    return Response.json({ ok: true }, { headers: { "Set-Cookie": `${unlocked.name}=1; Path=/guide; Max-Age=${unlocked.days * 86400}; HttpOnly; SameSite=Lax${secure}` } });
  } catch { return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 }); }
}
