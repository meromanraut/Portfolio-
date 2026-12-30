const hits = new Map();
export async function contact(req, env, send = fetch) {
  const reply = (status) => Response.json({ ok: status === 200 }, { status });
  if (req.method !== "POST") return reply(405);
  if (
    req.headers.get("origin") !== new URL(req.url).origin ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return reply(403);
  if (Number(req.headers.get("content-length")) > 16000) return reply(413);
  let body;
  try {
    body = await req.json();
  } catch {
    return reply(400);
  }
  const { name, email, message, website } = body || {};
  if (
    website ||
    ![name, email, message].every((v) => typeof v === "string" && v.trim()) ||
    name.length > 90 ||
    message.length > 3000 ||
    email.length > 254 ||
    !/^[-A-Za-z0-9._+]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email) ||
    /[\r\n]/.test(name)
  )
    return reply(400);
  if (!env.RESEND_API_KEY || !env.RESEND_FROM) return reply(503);
  const ip = req.headers.get("cf-connecting-ip") || "local",
    now = Date.now();
  for (const [id, h] of hits) if (h.end < now) hits.delete(id);
  const h = hits.get(ip) || { n: 0, end: now + 60000 };
  hits.set(ip, h);
  if (++h.n > 3) return reply(429);
  try {
    const res = await send("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.RESEND_FROM,
        to: ["romanraut321@gmail.com"],
        reply_to: email,
        subject: "Portfolio enquiry from " + name,
        text: name + " <" + email + ">\n\n" + message,
      }),
    });
    return reply(res.ok ? 200 : 502);
  } catch {
    return reply(502);
  }
}
