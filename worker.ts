interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
}
interface FormSpec { required: string[]; optional: string[]; labels: string[]; }
const FORM_SPECS: Record<string, FormSpec> = {
  "brand-enquiry": {
    required: ["fullName","email","company","website","industry","objective","message"],
    optional: ["budget"], labels: ["industry","objective"]
  },
  "creator-interest": {
    required: ["fullName","email","instagramUsername","instagramUrl","niche","country","followerRange"],
    optional: ["youtubeUrl","message"], labels: ["followerRange"]
  },
  "general-contact": {
    required: ["name","email","enquiryType","subject","message"],
    optional: [], labels: ["enquiryType"]
  }
};
const encoder = new TextEncoder();
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});
const html = (body: string, status = 200) => new Response(body, {
  status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options":"nosniff", "Referrer-Policy":"same-origin", "Content-Security-Policy":"default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src 'self' data:" }
});
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("Origin");
  return !!origin && origin === new URL(request.url).origin;
}
async function sha(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
async function submit(request: Request, env: Env): Promise<Response> {
  if (!sameOrigin(request)) return json({ok:false,message:"Request could not be verified."},403);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const key = await sha(ip);
  const now = Date.now();
  const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM submissions WHERE ip_hash=? AND created_at > ?").bind(key, now-10*60*1000).first<{n:number}>();
  if ((count?.n || 0) >= 5) return json({ok:false,message:"Too many submissions. Please try again later."},429);
  let incoming: Record<string,string>;
  try { incoming = await request.json() as Record<string,string>; } catch { return json({ok:false,message:"Invalid submission."},400); }
  const formName = incoming.__formName;
  const spec = FORM_SPECS[formName];
  if (!spec) return json({ok:false,message:"Unknown form."},400);
  const data: Record<string,string> = {};
  for (const key of [...spec.required,...spec.optional]) {
    const raw = incoming[key] ?? incoming[`labels.${key}`] ?? "";
    const value = String(raw).trim();
    if (spec.required.includes(key) && !value) return json({ok:false,message:`Please complete the ${key} field.`},400);
    if (value.length > 5000) return json({ok:false,message:"One of the fields is too long."},400);
    data[key] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "") || data.email.length > 254)
    return json({ok:false,message:"Please enter a valid email address."},400);
  if (formName === "brand-enquiry" && data.website && !/^https?:\/\//i.test(data.website))
    data.website = "https://" + data.website;
  if (formName === "creator-interest") {
    for (const k of ["instagramUrl","youtubeUrl"]) if (data[k] && !/^https?:\/\//i.test(data[k])) return json({ok:false,message:"Please enter a valid profile URL."},400);
  }
  await env.DB.prepare(
    "INSERT INTO submissions (form_type, name, email, company, subject, message, data_json, ip_hash, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
  ).bind(formName, data.fullName || data.name || "", data.email, data.company || "", data.subject || "", data.message || "", JSON.stringify(data), key, now).run();
  return json({ok:true});
}
async function handle(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname === "/api/submit" && request.method === "POST") return submit(request, env);
  // Admin UI and admin API are intentionally disabled. View submissions directly in Cloudflare D1.
  if (url.pathname === "/admin" || url.pathname === "/admin/" || url.pathname.startsWith("/api/admin/")) {
    return new Response("Not Found", { status: 404 });
  }
  return env.ASSETS.fetch(request);
}
export default { fetch: handle };
