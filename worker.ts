interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  ADMIN_PASSWORD: "Ankit";
  SESSION_SECRET: "MIMsMJ7Eog0nqtSPjN5cHjbxtq7NAoyl/OpF89hnJAI=";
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
function safeEqual(a: string, b: string): boolean {
  const aa = encoder.encode(a), bb = encoder.encode(b);
  let diff = aa.length ^ bb.length;
  for (let i=0; i<Math.max(aa.length,bb.length); i++) diff |= (aa[i] || 0) ^ (bb[i] || 0);
  return diff === 0;
}
async function hmac(secret: string, value: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value)));
  return btoa(String.fromCharCode(...sig)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
async function makeSession(env: Env): Promise<string> {
  const payload = btoa(JSON.stringify({ exp: Date.now() + 8*60*60*1000 })).replace(/=+$/,"");
  return `${payload}.${await hmac(env.SESSION_SECRET,payload)}`;
}
async function isAuthed(request: Request, env: Env): Promise<boolean> {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)aw_admin=([^;]+)/);
  if (!match) return false;
  const [payload, signature] = match[1].split(".");
  if (!payload || !signature || !safeEqual(signature, await hmac(env.SESSION_SECRET,payload))) return false;
  try { return JSON.parse(atob(payload)).exp > Date.now(); } catch { return false; }
}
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
const ADMIN_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AnkitWorks — Private Inbox</title><style>
:root{color-scheme:dark;--bg:#111;--panel:#1b1b1b;--paper:#f5f3ee;--muted:#a5a5a5;--lime:#c7ff5e;--line:#343434}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--paper);font:15px Inter,system-ui,sans-serif}header{padding:22px max(22px,calc((100vw - 1180px)/2));border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:16px}h1{font-size:20px;margin:0}small,.muted{color:var(--muted)}main{max-width:1180px;margin:30px auto;padding:0 20px}.panel{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:20px;margin-bottom:18px}input,select,button{font:inherit;border-radius:10px;padding:12px;border:1px solid var(--line);background:#111;color:var(--paper)}input,select{width:100%}.password-row{display:flex;gap:8px;align-items:stretch}.password-row input{flex:1;min-width:0}.password-row button{min-width:76px}button{cursor:pointer}button.primary{background:var(--lime);color:#111;border-color:var(--lime);font-weight:700}.toolbar{display:grid;grid-template-columns:1fr 190px 150px;gap:10px}.stats{display:flex;gap:18px;flex-wrap:wrap}.stat{background:#111;padding:14px 18px;border-radius:12px;min-width:130px}.stat strong{display:block;font-size:24px;color:var(--lime)}.entry{padding:17px 0;border-bottom:1px solid var(--line);display:grid;grid-template-columns:1.2fr 1fr 1.2fr auto;gap:14px;align-items:center}.entry:last-child{border:0}.pill{font-size:11px;color:var(--lime);border:1px solid #526a2b;padding:5px 8px;border-radius:30px;white-space:nowrap}.detail{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6;color:#ddd}.hidden{display:none!important}.error{color:#ff8d8d}.top-actions{display:flex;gap:8px}@media(max-width:700px){.toolbar{grid-template-columns:1fr}.entry{grid-template-columns:1fr;gap:7px}.stats{gap:8px}.stat{flex:1}}
</style></head><body><header><div><h1>AnkitWorks <span style="color:var(--lime)">/ Private Inbox</span></h1><small>Form submissions dashboard</small></div><div class="top-actions"><button id="refresh" class="hidden">Refresh</button><button id="logout" class="hidden">Log out</button></div></header><main>
<section id="login" class="panel" style="max-width:430px;margin:8vh auto"><h2>Admin sign in</h2><p class="muted">This area is private. Sign in to view enquiries.</p><form id="loginForm"><div class="password-row"><input id="password" type="password" placeholder="Admin password" autocomplete="current-password" required><button type="button" id="togglePassword" aria-label="Show password" aria-pressed="false">Show</button></div><p id="loginError" class="error"></p><button class="primary" style="width:100%">Sign in</button></form></section>
<section id="app" class="hidden"><div class="panel"><div class="stats"><div class="stat"><strong id="total">0</strong><small>Total submissions</small></div><div class="stat"><strong id="brands">0</strong><small>Brand enquiries</small></div><div class="stat"><strong id="creators">0</strong><small>Creator applications</small></div><div class="stat"><strong id="contacts">0</strong><small>Contact messages</small></div></div></div>
<div class="panel"><div class="toolbar"><input id="search" placeholder="Search name, email, company, message…"><select id="type"><option value="">All form types</option><option value="brand-enquiry">Brand enquiries</option><option value="creator-interest">Creator applications</option><option value="general-contact">Contact messages</option></select><select id="sort"><option value="new">Newest first</option><option value="old">Oldest first</option></select></div><div id="list" style="margin-top:12px"></div><p id="empty" class="muted hidden">No submissions found.</p></div></section></main>
<script>
const $=id=>document.getElementById(id);let rows=[];
async function api(path,opts={}){const r=await fetch(path,{credentials:'same-origin',...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});let d={};try{d=await r.json()}catch{}if(!r.ok)throw Error(d.message||'Request failed');return d}
function showApp(){ $('login').classList.add('hidden');$('app').classList.remove('hidden');$('logout').classList.remove('hidden');$('refresh').classList.remove('hidden');load()}
function showLogin(){ $('app').classList.add('hidden');$('login').classList.remove('hidden');$('logout').classList.add('hidden');$('refresh').classList.add('hidden')}
$('togglePassword').onclick=()=>{const p=$('password'),show=p.type==='password';p.type=show?'text':'password';$('togglePassword').textContent=show?'Hide':'Show';$('togglePassword').setAttribute('aria-label',show?'Hide password':'Show password');$('togglePassword').setAttribute('aria-pressed',String(show))};
$('loginForm').onsubmit=async e=>{e.preventDefault();$('loginError').textContent='';try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:$('password').value})});$('password').value='';showApp()}catch(x){$('loginError').textContent=x.message}};
$('logout').onclick=async()=>{await api('/api/admin/logout',{method:'POST',body:'{}'}).catch(()=>{});showLogin()};
$('refresh').onclick=load;$('search').oninput=render;$('type').onchange=render;$('sort').onchange=render;
async function load(){try{const d=await api('/api/admin/submissions');rows=d.submissions;$('total').textContent=rows.length;$('brands').textContent=rows.filter(x=>x.form_type==='brand-enquiry').length;$('creators').textContent=rows.filter(x=>x.form_type==='creator-interest').length;$('contacts').textContent=rows.filter(x=>x.form_type==='general-contact').length;render()}catch(e){if(e.message.includes('Unauthorized'))showLogin();else $('list').textContent=e.message}}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){let q=$('search').value.toLowerCase(),t=$('type').value;let a=rows.filter(x=>(!t||x.form_type===t)&&JSON.stringify(x).toLowerCase().includes(q));if($('sort').value==='old')a.reverse();$('empty').classList.toggle('hidden',a.length>0);$('list').innerHTML=a.map(x=>{let d=JSON.parse(x.data_json);let title=d.fullName||d.name||'New enquiry';let date=new Date(x.created_at).toLocaleString();return '<article class="entry"><div><strong>'+esc(title)+'</strong><br><small>'+esc(x.email)+'</small></div><div><span class="pill">'+esc(x.form_type)+'</span><br><small>'+esc(date)+'</small></div><div><small>'+esc(d.company||d.instagramUsername||d.subject||'')+'</small></div><button data-id="'+x.id+'">View details</button><div class="detail hidden" id="detail-'+x.id+'" style="grid-column:1/-1">'+Object.entries(d).map(([k,v])=>'<p><b>'+esc(k)+'</b><br>'+esc(v||'—')+'</p>').join('')+'</div></article>'}).join('');document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{$('detail-'+b.dataset.id).classList.toggle('hidden');b.textContent=b.textContent==='View details'?'Hide details':'View details'})}
api('/api/admin/me').then(showApp).catch(showLogin);
</script></body></html>`;
async function handle(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname === "/api/submit" && request.method === "POST") return submit(request, env);
  if (url.pathname === "/admin" || url.pathname === "/admin/") return html(ADMIN_HTML);
  if (url.pathname === "/api/admin/login" && request.method === "POST") {
    if (!sameOrigin(request)) return json({message:"Request could not be verified."},403);
    let body: {password?:string}; try { body=await request.json() as {password?:string}; } catch { return json({message:"Invalid request."},400); }
    const missingSecrets = [
      !env.ADMIN_PASSWORD ? "ADMIN_PASSWORD" : null,
      !env.SESSION_SECRET ? "SESSION_SECRET" : null
    ].filter(Boolean);
    if (missingSecrets.length) {
      return json({message:"Server configuration error: Missing secret binding(s): " + missingSecrets.join(", ") + "."},500);
    }

    if (!safeEqual(body.password || "", env.ADMIN_PASSWORD)) {
      return json({message:"Incorrect password."},401);
      }
    const token = await makeSession(env);
    return new Response(JSON.stringify({ok:true}),{headers:{"Content-Type":"application/json","Cache-Control":"no-store","Set-Cookie":`aw_admin=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`}});
  }
  if (url.pathname === "/api/admin/logout" && request.method === "POST") return new Response(JSON.stringify({ok:true}),{headers:{"Content-Type":"application/json","Set-Cookie":"aw_admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0"}});
  if (url.pathname.startsWith("/api/admin/")) {
    if (!(await isAuthed(request,env))) return json({message:"Unauthorized"},401);
    if (url.pathname === "/api/admin/me") return json({ok:true});
    if (url.pathname === "/api/admin/submissions" && request.method === "GET") {
      const result = await env.DB.prepare("SELECT id,form_type,name,email,company,subject,message,data_json,created_at FROM submissions ORDER BY created_at DESC LIMIT 500").all();
      return json({submissions:result.results || []});
    }
    return json({message:"Not found"},404);
  }
  return env.ASSETS.fetch(request);
}
export default { fetch: handle };
