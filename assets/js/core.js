/* ===== AVAND core: data layer, UI kit, shared components ===== */
(function () {
"use strict";
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const fa = n => Number(n || 0).toLocaleString("fa-IR");
const B = n => fa(n) + " میلیارد تومان";
const uid = p => p + "-" + Math.random().toString(36).slice(2, 7).toUpperCase();
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const today = () => new Date().toLocaleDateString("fa-IR");
const lat = s => String(s).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const num = s => +lat(s).replace(/[^\d.-]/g, "") || 0;
const okPhone = s => /^0\d{9,10}$/.test(lat(s).replace(/[\s\-()]/g, ""));
const okMail = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s).trim());
const debounce = (f, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', chev: '<path d="m6 9 6 6 6-6"/>', left: '<path d="m15 18-6-6 6-6"/>',
  up: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/><path d="M4 21h16"/>', down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/><path d="M4 3h16"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>', grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  scale: '<path d="M12 3v18M5 7h14M7 7l-3 6h6zM17 7l-3 6h6z"/>', shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
  hand: '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6"/><path d="M11 11V4a1.5 1.5 0 0 1 3 0v7"/><path d="M14 11V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7v-2a1.5 1.5 0 0 1 3 0"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 4 9 15 15 0 0 1-4 9 15 15 0 0 1-4-9 15 15 0 0 1 4-9Z"/>',
  mega: '<path d="m3 11 16-6v14L3 13z"/><path d="M7 12v5a2 2 0 0 0 4 0v-4"/>', link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>', warn: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  print: '<path d="M6 9V2h12v7"/><rect x="6" y="14" width="12" height="8"/><path d="M6 18H2v-6h20v6h-4"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
  arrow: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>'
};
const ic = (n, c) => `<svg class="ic ${c || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${P[n] || P.info}</svg>`;
/* ---- data ---- */
const KEY = "avand_v4";
function load() { try { const r = localStorage.getItem(KEY); if (r) { const d = JSON.parse(r); if (d && d.version === 4) return d; } } catch (e) {} return JSON.parse(JSON.stringify(window.AV_SEED)); }
let db = load();
const bus = new EventTarget();
const emit = (n, d) => bus.dispatchEvent(new CustomEvent(n, { detail: d }));
const on = (n, f) => bus.addEventListener(n, f);
function save(silent) { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast("حافظهٔ مرورگر پر است", "bad"); } if (!silent) emit("av:change"); }
const repo = {
  all: c => db[c] || [], find: (c, id) => (db[c] || []).find(x => x.id === id),
  add(c, r) { db[c].unshift(r); save(); return r; },
  patch(c, id, p) { const r = repo.find(c, id); if (r) Object.assign(r, p); save(); return r; },
  del(c, id) { db[c] = db[c].filter(x => x.id !== id); save(); }
};
const S = () => db.session;
const setS = p => { Object.assign(db.session, p); save(); };
const opp = id => repo.find("opportunities", id);
const inv = id => repo.find("investors", id);
const own = id => repo.find("owners", id);
const expert = id => repo.find("EXPERTS", id) || window.AV_SEED.EXPERTS.find(e => e.id === id);
const catName = id => (window.AV_SEED.CATS.find(c => c.id === id) || {}).name || id;
const stageName = (list, id) => (list.find(s => s[0] === id) || [, id])[1];
const canSee = oid => { const s = S(); if (s.role === "staff") return true; if (s.role !== "investor") return false;
  const i = inv(s.investor); if (!i || i.nda !== "signed") return false;
  return db.access.some(a => a.investor === s.investor && a.opp === oid && a.status === "approved"); };
const accessOf = oid => db.access.find(a => a.investor === S().investor && a.opp === oid);
function requestAccess(oid, note) {
  const s = S(); if (s.role !== "investor") { toast("ابتدا نقش سرمایه‌گذار را انتخاب کنید", "warn"); return null; }
  const i = inv(s.investor);
  if (i.nda !== "signed") { toast("امضای توافق‌نامهٔ محرمانگی الزامی است", "warn"); return null; }
  if (accessOf(oid)) { toast("درخواست قبلاً ثبت شده است", "info"); return null; }
  const a = repo.add("access", { id: uid("AC"), investor: s.investor, opp: oid, status: "pending", date: today(), note: note || "" });
  repo.add("requests", { id: uid("RQ"), kind: "nda", ref: oid, name: i.name, date: today(), status: "new", payload: note || "درخواست دسترسی به اطلاعات محرمانهٔ پرونده." });
  toast("درخواست دسترسی ثبت شد"); return a;
}
function addRequest(kind, ref, name, payload) { return repo.add("requests", { id: uid("RQ"), kind, ref, name, date: today(), status: "new", payload }); }
/* ---- UI ---- */
const toastBox = document.createElement("div"); toastBox.id = "toasts"; toastBox.setAttribute("aria-live", "polite");
const TI = { ok: P.check, info: P.info, warn: P.warn, bad: P.x };
function toast(msg, type, act) {
  const t = document.createElement("div"); t.className = "toast " + (type || "ok");
  t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${TI[type || "ok"]}</svg><span>${esc(msg)}</span>`;
  if (act) { const b = document.createElement("button"); b.textContent = act.label; b.onclick = () => { act.fn(); kill(); }; t.appendChild(b); }
  toastBox.appendChild(t); const kill = () => { t.classList.add("out"); setTimeout(() => t.remove(), 240); };
  setTimeout(kill, act ? 6500 : 3400);
}
const scrim = document.createElement("div"); scrim.id = "scrim"; scrim.hidden = true;
const drawerEl = document.createElement("aside"); drawerEl.id = "drawer"; drawerEl.hidden = true; drawerEl.setAttribute("role", "dialog"); drawerEl.setAttribute("aria-modal", "true");
const modalEl = document.createElement("div"); modalEl.id = "modal"; modalEl.setAttribute("role", "dialog"); modalEl.setAttribute("aria-modal", "true");
let lastFocus = null, ctx = null;
const lock = b => document.documentElement.classList.toggle("lock", b);
function drawer(title, sub, icon, body, foot, c) {
  ctx = c || null;
  drawerEl.innerHTML = `<div class="dh"><span class="ico">${ic(icon || "file")}</span><div><b>${esc(title)}</b><small>${esc(sub || "")}</small></div><button class="dx" data-close aria-label="بستن">${ic("x")}</button></div><div class="db">${body}</div>${foot ? `<div class="df">${foot}</div>` : ""}`;
  lastFocus = document.activeElement; scrim.hidden = false; drawerEl.hidden = false;
  requestAnimationFrame(() => { scrim.classList.add("show"); drawerEl.classList.add("show"); }); lock(true);
  const f = drawerEl.querySelector("input,select,textarea,button:not([data-close])"); (f || drawerEl.querySelector(".dx")).focus();
}
function closeDrawer() { if (drawerEl.hidden) return; drawerEl.classList.remove("show"); hideScrim(); setTimeout(() => { drawerEl.hidden = true; drawerEl.innerHTML = ""; }, 300); ctx = null; lastFocus && lastFocus.focus && lastFocus.focus(); }
function hideScrim() { scrim.classList.remove("show"); if (modalEl.classList.contains("show")) return; setTimeout(() => { scrim.hidden = true; }, 240); lock(false); }
function modal(html) { modalEl.innerHTML = `<div class="mbox">${html}</div>`; modalEl.classList.add("show"); scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("show")); lock(true); const f = modalEl.querySelector("input,select,textarea,button"); f && f.focus(); }
function closeModal() { if (!modalEl.classList.contains("show")) return; modalEl.classList.remove("show"); modalEl.innerHTML = ""; hideScrim(); }
function confirmBox(title, text, ok, fn, danger) { modal(`<h3>${esc(title)}</h3><p>${text}</p><div class="row" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn ${danger ? "d" : "p"} sm" id="cfOk">${esc(ok)}</button></div>`); $("#cfOk").onclick = () => { closeModal(); fn(); }; }
function trap(el, e) { if (e.key !== "Tab") return; const f = $$("a[href],button:not([disabled]),input,select,textarea", el).filter(x => x.offsetParent !== null); if (!f.length) return; const a = f[0], b = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } }
const field = (id, label, input, req, err) => `<div class="field" data-f="${id}"><label for="${id}">${esc(label)}${req ? " <i>*</i>" : ""}</label>${input}<span class="er">${esc(err || "این فیلد الزامی است")}</span></div>`;
const val = id => { const e = document.getElementById(id); return e ? (e.type === "checkbox" ? e.checked : e.value.trim()) : ""; };
const setErr = (id, on) => { const f = document.querySelector(`[data-f="${id}"]`); if (f) f.classList.toggle("err", on); return !on; };
const empty = (icon, title, text, btn) => `<div class="empty">${ic(icon)}<h3>${esc(title)}</h3><p>${esc(text)}</p>${btn || ""}</div>`;
const kv = rows => `<div class="kv">${rows.map(r => `<div><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join("")}</div>`;
const demo = () => '<span class="demo">داده نمونه</span>';
function tabsInit(root) {
  const btns = $$("[data-tab]", root), panes = $$("[data-pane]", root);
  btns.forEach(b => b.onclick = () => { btns.forEach(x => x.classList.toggle("on", x === b)); panes.forEach(p => p.classList.toggle("on", p.dataset.pane === b.dataset.tab)); });
}
function filePick(cb, accept) { const i = document.createElement("input"); i.type = "file"; i.accept = accept || "*/*"; i.onchange = () => { const f = i.files[0]; if (!f) return;
  if (f.size > 6 * 1024 * 1024) { toast("حداکثر حجم فایل ۶ مگابایت است", "bad"); return; }
  const meta = { name: f.name, size: f.size > 1048576 ? fa((f.size / 1048576).toFixed(1)) + " مگابایت" : fa(Math.round(f.size / 1024)) + " کیلوبایت" };
  if (f.type.startsWith("image/")) { const r = new FileReader(); r.onload = () => { const img = new Image(); img.onload = () => { const sc = Math.min(1, 900 / img.width), c = document.createElement("canvas"); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); meta.data = c.toDataURL("image/jpeg", .7); cb(meta); }; img.src = r.result; }; r.readAsDataURL(f); }
  else cb(meta); }; i.click(); }
function csv(rows, name) { const s = rows.map(r => r.map(c => '"' + String(c == null ? "" : c).replace(/"/g, '""') + '"').join(",")).join("\n"); const b = new Blob(["\uFEFF" + s], { type: "text/csv;charset=utf-8" }); const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1200); }
function download(name, text) { const b = new Blob([text], { type: "application/json" }); const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1200); }
/* ---- components ---- */
const NAV = [["home", "index.html", "خانه"], ["market", "market.html", "بازار دارایی‌ها"], ["revival", "revival.html", "احیا و مدیریت"], ["growth", "growth.html", "توسعه بازار"], ["services", "services.html", "بازوی خدمات"]];
const MORE = [["about.html", "shield", "درباره، حاکمیت و تماس"], ["investor.html", "brief", "پنل سرمایه‌گذار"], ["owner.html", "building", "پنل مالک دارایی"], ["console.html", "grid", "کنسول مدیریت آوند"]];
const LOGO = `<svg viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" rx="4" fill="#0F2438"/><rect x="10" y="10" width="10.5" height="10.5" fill="#A98A44"/><rect x="23.5" y="10" width="10.5" height="10.5" fill="#fff" opacity=".38"/><rect x="10" y="23.5" width="10.5" height="10.5" fill="#fff" opacity=".38"/><rect x="23.5" y="23.5" width="10.5" height="10.5" fill="#fff" opacity=".62"/></svg>`;
const ROLES = [["guest", "مهمان"], ["investor", "سرمایه‌گذار"], ["owner", "مالک دارایی"], ["staff", "کارشناس آوند"]];
customElements.define("av-header", class extends HTMLElement {
  connectedCallback() {
    const page = document.body.dataset.page || "";
    this.innerHTML = `<div class="progress" id="prog"><i></i></div>
    <header class="hd" id="hd">
      <div class="util"><div class="wrap wide"><span>نسخهٔ پیش‌نمایش · <b>تمام رکوردها دادهٔ نمونه‌اند</b></span>
        <span class="role"><label for="roleSel">نقش فعال:</label><select id="roleSel">${ROLES.map(r => `<option value="${r[0]}">${r[1]}</option>`).join("")}</select></span></div></div>
      <div class="wrap wide hd-in">
        <a class="brand" href="index.html">${LOGO}<span><b>آوند</b><small>گروه اقتصادی</small></span></a>
        <nav class="nav" id="nav" aria-label="ناوبری اصلی">
          ${NAV.map(n => `<a href="${n[1]}" class="${page === n[0] ? "on" : ""}" ${page === n[0] ? 'aria-current="page"' : ""}>${n[2]}</a>`).join("")}
          <div class="more"><button id="moreBtn" aria-expanded="false">پنل‌ها و درباره ${ic("chev")}</button><div class="pop" id="morePop">${MORE.map(m => `<a href="${m[0]}">${ic(m[1])}${m[2]}</a>`).join("")}</div></div>
          <div class="m-role" style="display:none"><label for="roleSelM">نقش:</label><select class="sel" id="roleSelM" style="width:auto">${ROLES.map(r => `<option value="${r[0]}">${r[1]}</option>`).join("")}</select></div>
          <a class="btn p sm nav-cta" href="market.html">ورود به بازار دارایی‌ها</a>
        </nav>
        <div class="hd-act">
          <a class="btn s sm" href="contact.html" id="ctaDesk">درخواست بررسی</a>
          <button class="burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="منو"><span></span><span></span><span></span></button>
        </div>
      </div>
    </header>`;
    const hd = $("#hd", this);
    const syncRole = () => { const a = $("#roleSel", this), b = $("#roleSelM", this); if (a) a.value = S().role; if (b) b.value = S().role; };
    syncRole();
    const changeRole = v => { setS({ role: v }); syncRole(); toast("نقش فعال: " + (ROLES.find(r => r[0] === v) || [])[1], "info");
      if (v === "investor" && !["investor", "opportunity", "market"].includes(page)) location.href = "investor.html";
      else if (v === "owner" && page !== "owner") location.href = "owner.html";
      else if (v === "staff" && page !== "console") location.href = "console.html"; };
    $("#roleSel", this).onchange = e => changeRole(e.target.value);
    $("#roleSelM", this).onchange = e => changeRole(e.target.value);
    on("av:change", syncRole);
    const closePops = () => $("#morePop", this).classList.remove("open");
    $("#moreBtn", this).onclick = e => { e.stopPropagation(); const p = $("#morePop", this); const o = p.classList.contains("open"); closePops(); p.classList.toggle("open", !o); $("#moreBtn", this).setAttribute("aria-expanded", String(!o)); };
    $("#burger", this).onclick = () => { const o = hd.classList.toggle("open"); $("#burger", this).setAttribute("aria-expanded", String(o)); };
    $$(".nav a", this).forEach(a => a.onclick = () => hd.classList.remove("open"));
    document.addEventListener("click", e => { if (!e.target.closest("av-header")) { closePops(); hd.classList.remove("open"); } });
    const bar = $("#prog i", this);
    const onScroll = () => { hd.classList.toggle("sc", scrollY > 8); const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%"; };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    addEventListener("resize", () => { if (innerWidth > 1023) hd.classList.remove("open"); });
  }
});
customElements.define("av-footer", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<footer class="ft"><div class="wrap wide ft-g">
      <div><a class="brand" href="index.html">${LOGO}<span><b>آوند</b><small>گروه اقتصادی</small></span></a>
        <p style="margin-top:14px;max-width:300px;line-height:2">شناسایی ظرفیت‌ها، اتصال منابع، مدیریت فرصت‌ها و تبدیل ظرفیت‌های موجود به ارزش اقتصادی — در چهار بازوی تخصصی.</p>
        <span class="demo">نسخهٔ پیش‌نمایش — دادهٔ نمونه</span></div>
      <div><h4>بازوها</h4><a href="market.html">بازار دارایی‌ها و سرمایه‌گذاری</a><a href="revival.html">احیا و مدیریت کسب‌وکارها</a><a href="growth.html">توسعه بازار و افزایش فروش</a><a href="services.html">بازوی خدمات (برند چاره)</a></div>
      <div><h4>پنل‌ها</h4><a href="investor.html">پنل سرمایه‌گذاران</a><a href="owner.html">پنل صاحبان دارایی</a><a href="console.html">کنسول مدیریت آوند</a><a href="console.html#crm">بانک اطلاعاتی و CRM</a></div>
      <div><h4>حاکمیت و تماس</h4><a href="about.html">درباره و ساختار مدیریتی</a><a href="about.html#conf">محرمانگی و قراردادها</a><a href="contact.html">ثبت درخواست</a><span class="fi">info@avand.example</span><span class="fi">۰۲۱ – ۰۰۰۰۰۰۰۰ (نمونه)</span></div>
    </div><div class="wrap wide ft-b"><span>© ۱۴۰۵ گروه اقتصادی آوند — نسخهٔ نمایشی استاتیک</span><span>طراحی و توسعه: <a href="https://github.com/sorna-fast" target="_blank" rel="noopener">sorna-fast</a></span></div></footer>`;
  }
});
/* ---- boot ---- */
function boot() {
  document.body.append(scrim, drawerEl, modalEl, toastBox);
  scrim.onclick = () => { closeDrawer(); closeModal(); };
  document.addEventListener("click", e => { if (e.target.closest("[data-close]")) { closeDrawer(); closeModal(); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawer(); closeModal(); } if (e.key === "Tab") { if (modalEl.classList.contains("show")) trap(modalEl, e); else trap(drawerEl, e); } });
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .08 });
  const obs = () => $$("[data-r]:not(.in)").forEach(el => io.observe(el)); obs(); on("av:reveal", obs);
  $$("[data-bar]").forEach(i => requestAnimationFrame(() => i.style.width = i.dataset.bar + "%"));
}
document.addEventListener("DOMContentLoaded", boot);
window.AV = { $, $$, fa, B, uid, esc, today, lat, num, okPhone, okMail, debounce, ic, db: () => db, repo, S, setS, save, emit, on, opp, inv, own, expert, catName, stageName, canSee, accessOf, requestAccess, addRequest, toast, drawer, closeDrawer, modal, closeModal, confirmBox, field, val, setErr, empty, kv, demo, tabsInit, filePick, csv, download, reveal: () => emit("av:reveal"), ctx: () => ctx, reset: () => { localStorage.removeItem(KEY); db = load(); save(); } };
})();