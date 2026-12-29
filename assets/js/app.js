/* ===== AVAND page controllers ===== */
(function () {
"use strict";
const A = window.AV, D = window.AV_SEED;
const { $, $$, fa, B, uid, esc, today, num, okPhone, okMail, debounce, ic, db, repo, S, setS, save, on, opp, inv, own, expert, catName, stageName, canSee, accessOf, requestAccess, addRequest, toast, drawer, closeDrawer, modal, closeModal, confirmBox, field, val, setErr, empty, kv, demo, tabsInit, filePick, csv, download, reveal } = A;
const page = document.body.dataset.page;
const stageTag = s => ({ screening: "info", valuation: "info", ready: "ok", negotiation: "warn", contract: "brass", transferred: "navy" }[s] || "");
const riskTag = r => ({ low: ["ok", "ریسک پایین"], mid: ["warn", "ریسک متوسط"], high: ["risk", "ریسک بالا"] }[r]);
const oppCard = o => `<article class="opp" data-r>
  <div class="opp-h"><span class="ico">${ic("building")}</span><div><h3>${esc(o.title)}</h3><span class="ref">${o.id} · ${catName(o.cat)}</span></div></div>
  <div class="opp-b">
    <div class="row"><span class="tag ${stageTag(o.stage)}">${stageName(D.STAGES, o.stage)}</span><span class="tag ${riskTag(o.risk)[0]}">${riskTag(o.risk)[1]}</span>${demo()}</div>
    <p class="sm muted" style="line-height:1.95">${esc(o.summary.slice(0, 130))}…</p>
    <div class="opp-fig"><div><span>ارزش تقریبی</span><b>${fa(o.value)}<small>میلیارد تومان</small></b></div><div><span>سرمایهٔ موردنیاز</span><b>${fa(o.capital)}<small>میلیارد تومان</small></b></div></div>
    ${kv([["حوزهٔ فعالیت", o.domain], ["موقعیت", o.city], ["مدل پیشنهادی", o.equity]])}
  </div>
  <div class="opp-f"><a class="btn p sm" href="opportunity.html?id=${o.id}">پروندهٔ دیجیتال</a><button class="btn s sm" data-review="${o.id}">درخواست بررسی</button></div>
</article>`;
function reviewModal(oid) {
  const o = opp(oid); if (!o) return;
  modal(`<h3>درخواست بررسی فرصت</h3><p>${esc(o.title)} — ${o.id}</p>
    ${field("rvName", "نام و نام خانوادگی / شرکت", `<input class="inp" id="rvName" value="${esc(S().role === "investor" ? (inv(S().investor) || {}).name || "" : "")}">`, true, "نام را وارد کنید")}
    ${field("rvPhone", "شمارهٔ تماس", `<input class="inp" id="rvPhone" inputmode="tel" placeholder="۰۹۱۲…">`, true, "شمارهٔ معتبر وارد کنید")}
    ${field("rvAmount", "سرمایهٔ قابل تخصیص (میلیارد تومان)", `<input class="inp" id="rvAmount" inputmode="numeric" value="${o.capital}">`)}
    ${field("rvNote", "توضیح درخواست", `<textarea class="ta" id="rvNote" placeholder="هدف سرمایه‌گذاری، زمان‌بندی، شرایط…"></textarea>`)}
    <label class="check mt"><input type="checkbox" id="rvNda"><span>متقاضی امضای توافق‌نامهٔ محرمانگی برای دسترسی به اطلاعات تکمیلی هستم.</span></label>
    <div class="row mt" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn p sm" id="rvGo">ثبت درخواست</button></div>`);
  $("#rvGo").onclick = () => {
    let ok = true; ok = setErr("rvName", val("rvName").length < 3) && ok; ok = setErr("rvPhone", !okPhone(val("rvPhone"))) && ok;
    if (!ok) return;
    addRequest("review", oid, val("rvName"), `تماس: ${val("rvPhone")} · سرمایه: ${val("rvAmount")} میلیارد · ${val("rvNote")}${val("rvNda") ? " · متقاضی NDA" : ""}`);
    if (val("rvNda") && S().role === "investor") requestAccess(oid, val("rvNote"));
    closeModal(); toast("درخواست بررسی ثبت شد — کد پیگیری در پنل شما");
  };
}
document.addEventListener("click", e => { const b = e.target.closest("[data-review]"); if (b) reviewModal(b.dataset.review); });
/* ================= HOME ================= */
if (page === "home") {
  $("#figures").innerHTML = [["۴", "بازوی تخصصی"], ["۸", "دستهٔ دارایی"], ["۷", "مدل معامله و مشارکت"], ["۶", "مرحلهٔ پروندهٔ دیجیتال"]].map(f => `<div class="fig"><b>${f[0]}</b><span>${f[1]}</span></div>`).join("");
  $("#arms").innerHTML = [
    ["۰۱", "بازار دارایی‌ها و سرمایه‌گذاری", "شناسایی، ارزیابی، ارزش‌گذاری و تسهیل معامله؛ هر دارایی در یک پروندهٔ دیجیتال با تفکیک اطلاعات عمومی و محرمانه.", "market.html", "folder"],
    ["۰۲", "احیا و مدیریت کسب‌وکارها", "عارضه‌یابی، برنامهٔ احیا، پذیرش مدیریت و معرفی مدیران و متخصصان؛ با پروندهٔ قابل پیگیری از ورود تا واگذاری.", "revival.html", "brief"],
    ["۰۳", "توسعه بازار و افزایش فروش", "توسعهٔ بازار داخلی و صادراتی، شبکهٔ فروش، همکاری تجاری و مشاورهٔ تخصصی مالی، حقوقی، بیمه و مدیریت.", "growth.html", "chart"],
    ["۰۴", "بازوی خدمات — برند چاره", "شبکهٔ خدمات روزمره با هویت و مسیر کاربری مستقل، مدل کمیسیون شفاف و دسته‌بندی قابل توسعه.", "services.html", "grid"]
  ].map((a, i) => `<article class="card hov" data-r style="--d:${i * .05}s"><div class="row" style="align-items:flex-start"><span class="ico brass lg">${ic(a[4])}</span><div><span class="eyeb" style="margin:0">بازوی ${a[0]}</span><h3>${a[1]}</h3></div></div><p class="sm muted mt" style="line-height:2">${a[2]}</p><a class="btn s sm mt" href="${a[3]}">ورود به بازو</a></article>`).join("");
  $("#featured").innerHTML = db().opportunities.filter(o => ["ready", "negotiation", "contract"].includes(o.stage)).slice(0, 3).map(oppCard).join("");
  $("#caps").innerHTML = [
    ["brief", "پنل سرمایه‌گذاران", "پرونده‌های مرتبط، وضعیت محرمانگی، درخواست‌ها و خط لولهٔ معاملات.", "investor.html"],
    ["building", "پنل صاحبان دارایی", "ثبت دارایی، بارگذاری مستندات، وضعیت ارزیابی و علاقه‌مندی سرمایه‌گذاران.", "owner.html"],
    ["users", "بانک اطلاعاتی سرمایه‌گذاران", "پروفایل، دامنهٔ سرمایه، بخش‌های هدف و سطح ریسک‌پذیری.", "console.html#investors"],
    ["folder", "مدیریت معاملات", "خط لولهٔ مرحله‌ای از معرفی تا قرارداد نهایی.", "console.html#deals"],
    ["msg", "مدیریت ارتباط با مشتری", "ثبت تماس، جلسه و یادداشت برای هر مخاطب.", "console.html#crm"],
    ["chart", "گزارش فرصت‌ها", "گزارش ارزش، مرحله، نرخ تبدیل و خروجی CSV.", "console.html#reports"],
    ["scale", "قراردادها و مذاکرات", "پیش‌نویس، بررسی، امضا و ثبت سوابق مذاکره.", "console.html#contracts"]
  ].map((c, i) => `<a class="card hov" href="${c[3]}" data-r style="--d:${i * .04}s"><span class="ico">${ic(c[0])}</span><h3 style="margin-top:12px">${c[1]}</h3><p class="sm muted">${c[2]}</p></a>`).join("");
  $("#dossierSteps").innerHTML = D.STAGES.map((s, i) => `<div class="stp ${i < 3 ? "done" : i === 3 ? "now" : ""}"><i>${fa(i + 1)}</i><b>${s[1]}</b><small>${["ثبت و غربالگری اولیه", "ارزش‌گذاری کارشناسی", "عرضهٔ عمومی پرونده", "مذاکره و راستی‌آزمایی", "تنظیم و امضای قرارداد", "انتقال و بستن پرونده"][i]}</small></div>`).join("");
  reveal();
}
/* ================= MARKET ================= */
if (page === "market") {
  const st = { q: "", cat: "all", stage: "all", sort: "value", max: 0 };
  const p = new URLSearchParams(location.search); if (p.get("cat")) st.cat = p.get("cat");
  $("#cats").innerHTML = `<button data-c="all" class="on">همهٔ دسته‌ها <small>${fa(db().opportunities.length)}</small></button>` + D.CATS.map(c => `<button data-c="${c.id}">${c.name} <small>${fa(db().opportunities.filter(o => o.cat === c.id).length)}</small></button>`).join("");
  $("#stages").innerHTML = `<option value="all">همهٔ مراحل</option>` + D.STAGES.map(s => `<option value="${s[0]}">${s[1]}</option>`).join("");
  const render = () => {
    let list = db().opportunities.filter(o => (st.cat === "all" || o.cat === st.cat) && (st.stage === "all" || o.stage === st.stage) && (!st.max || o.capital <= st.max) && (!st.q || (o.title + o.domain + o.city + o.summary).includes(st.q.trim())));
    list.sort({ value: (a, b) => b.value - a.value, capital: (a, b) => a.capital - b.capital, cheap: (a, b) => a.value - b.value, stage: (a, b) => D.STAGES.findIndex(s => s[0] === b.stage) - D.STAGES.findIndex(s => s[0] === a.stage) }[st.sort]);
    $("#grid").innerHTML = list.map(oppCard).join("");
    $("#grid").hidden = !list.length; $("#empty").hidden = !!list.length;
    $("#count").innerHTML = `<b>${fa(list.length)}</b> پرونده · مجموع ارزش ${B(list.reduce((a, o) => a + o.value, 0))} · سرمایهٔ موردنیاز ${B(list.reduce((a, o) => a + o.capital, 0))}`;
    $$("#cats button").forEach(b => b.classList.toggle("on", b.dataset.c === st.cat));
    const u = new URLSearchParams(); if (st.cat !== "all") u.set("cat", st.cat);
    history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : "")); reveal();
  };
  $("#q").oninput = debounce(e => { st.q = e.target.value; render(); }, 120);
  $("#cats").onclick = e => { const b = e.target.closest("[data-c]"); if (b) { st.cat = b.dataset.c; render(); } };
  $("#stages").onchange = e => { st.stage = e.target.value; render(); };
  $("#sort").onchange = e => { st.sort = e.target.value; render(); };
  $("#maxCap").onchange = e => { st.max = num(e.target.value); render(); };
  $("#reset").onclick = () => { st.q = ""; st.cat = "all"; st.stage = "all"; st.max = 0; $("#q").value = ""; $("#stages").value = "all"; $("#maxCap").value = ""; render(); };
  $("#expCsv").onclick = () => csv([["کد", "عنوان", "دسته", "شهر", "مرحله", "ارزش (میلیارد)", "سرمایه موردنیاز (میلیارد)", "مدل"], ...db().opportunities.map(o => [o.id, o.title, catName(o.cat), o.city, stageName(D.STAGES, o.stage), o.value, o.capital, o.equity])], "avand-opportunities.csv");
  render(); on("av:change", render);
}
/* ================= OPPORTUNITY (digital dossier) ================= */
if (page === "opportunity") {
  const params = new URLSearchParams(location.search);
  let id = params.get("id") || db().opportunities[0].id;
  $("#picker").innerHTML = db().opportunities.map(o => `<option value="${o.id}" ${o.id === id ? "selected" : ""}>${o.id} — ${o.title}</option>`).join("");
  $("#picker").onchange = e => { location.href = "opportunity.html?id=" + e.target.value; };
  const render = () => {
    const o = opp(id); if (!o) { $("#dossier").innerHTML = empty("folder", "پرونده یافت نشد", "از بازار دارایی‌ها یک پرونده انتخاب کنید.", `<a class="btn p sm" href="market.html">بازار دارایی‌ها</a>`); return; }
    const see = canSee(o.id), acc = accessOf(o.id);
    $("#head").innerHTML = `<div class="between"><div><span class="eyeb">پروندهٔ دیجیتال دارایی</span><h1 style="font-size:clamp(28px,3.6vw,42px)">${esc(o.title)}</h1>
      <div class="row mt"><span class="tag navy">${o.id}</span><span class="tag">${catName(o.cat)}</span><span class="tag ${stageTag(o.stage)}">${stageName(D.STAGES, o.stage)}</span><span class="tag ${riskTag(o.risk)[0]}">${riskTag(o.risk)[1]}</span>${demo()}</div></div>
      <div class="row"><button class="btn p" data-review="${o.id}">درخواست بررسی فرصت</button><button class="btn s" id="printBtn">${ic("print")}چاپ پرونده</button><button class="btn s" id="expBtn">${ic("down")}خروجی JSON</button></div></div>`;
    $("#figures").innerHTML = [["ارزش تقریبی", fa(o.value), "میلیارد تومان"], ["سرمایهٔ موردنیاز", fa(o.capital), "میلیارد تومان"], ["مدل پیشنهادی", o.equity, "قابل مذاکره"], ["امتیاز ارزیابی", fa(o.evaluation.score), "از ۵"]].map(f => `<div class="fig"><b style="${f[0] === "مدل پیشنهادی" ? "font-size:19px" : ""}">${esc(f[1])}</b><span>${f[0]}${f[2] ? " · " + f[2] : ""}</span></div>`).join("");
    $("#p-overview").innerHTML = `<div class="g2"><div class="card"><span class="eyeb">خلاصهٔ عمومی</span><p class="lead" style="font-size:14px">${esc(o.summary)}</p>
        <h4 class="mt2 mb">نقاط قوت پرونده</h4><ul style="list-style:none;display:grid;gap:8px">${o.highlights.map(h => `<li class="sm" style="display:flex;gap:8px"><span style="color:var(--brass2)">—</span>${esc(h)}</li>`).join("")}</ul>
        <h4 class="mt2 mb">ریسک‌های اعلام‌شده</h4><ul style="list-style:none;display:grid;gap:8px">${o.risks.map(h => `<li class="sm" style="display:flex;gap:8px"><span style="color:var(--risk)">—</span>${esc(h)}</li>`).join("")}</ul></div>
      <div class="card"><span class="eyeb">شناسنامهٔ دارایی</span>${kv([["حوزهٔ فعالیت", o.domain], ["دستهٔ دارایی", catName(o.cat)], ["موقعیت", o.city], ["مرحلهٔ پرونده", stageName(D.STAGES, o.stage)], ["سطح ریسک", riskTag(o.risk)[1]], ["مدل‌های معامله", o.models.length + " مدل"]])}
        <h4 class="mt2 mb">مدل‌های معامله و مشارکت</h4><div class="row">${o.models.map(m => `<span class="tag brass">${esc(m)}</span>`).join("")}</div>
        <div class="note mt2">اطلاعات این بخش عمومی است. اطلاعات محرمانه پس از امضای توافق‌نامهٔ محرمانگی و تأیید مالک قابل دسترسی است.</div></div></div>`;
    $("#p-specs").innerHTML = `<div class="g2"><div class="card"><span class="eyeb">مشخصات فنی و عملیاتی</span>${kv(o.specs)}</div>
      <div class="card"><span class="eyeb">شاخص‌های مالی عمومی</span>${kv(o.fin)}<div class="note info mt2">ارقام برآوردی و نمونه‌اند؛ مبنای معامله، گزارش رسمی ارزیابی و راستی‌آزمایی است.</div></div></div>`;
    $("#p-eval").innerHTML = `<div class="g2"><div class="card"><span class="eyeb">ارزیابی کارشناسی</span>
        ${kv([["روش ارزیابی", o.evaluation.method], ["مرجع", o.evaluation.analyst], ["تاریخ", o.evaluation.date], ["امتیاز کل", fa(o.evaluation.score) + " از ۵"]])}
        <h4 class="mt2 mb">معیارهای ارزیابی</h4>${o.evaluation.criteria.map(c => `<div style="margin-bottom:10px"><div class="between sm"><span>${esc(c.k)}</span><b>${fa(c.score)}</b></div><div class="bar"><i data-bar="${c.score / 5 * 100}"></i></div></div>`).join("")}</div>
      <div class="card"><span class="eyeb">یادداشت کارشناس</span><ul style="list-style:none;display:grid;gap:10px">${o.evaluation.notes.map(n => `<li class="sm" style="display:flex;gap:8px"><span style="color:var(--brass2)">—</span>${esc(n)}</li>`).join("")}</ul>
        <div class="note ok mt2">پرونده پیش از عرضه، توسط کمیتهٔ ارزیابی (مالی، حقوقی، فنی) بررسی و مستندسازی شده است.</div></div></div>`;
    const docs = o.documents.filter(d => d.access === "public" || see);
    $("#p-docs").innerHTML = `<div class="between mb"><span class="eyeb" style="margin:0">مستندات پرونده</span><div class="row"><span class="tag">${fa(docs.length)} سند قابل مشاهده</span><button class="btn s sm" id="upBtn">${ic("up")}بارگذاری سند</button></div></div>
      <div class="doclist">${docs.map(d => `<div class="docrow"><span class="ico">${ic("file")}</span><div><div class="nm">${esc(d.name)}</div><div class="mt">${esc(d.type)} · ${esc(d.size)} · ${esc(d.date)}</div></div>
        <div class="act"><span class="tag ${d.access === "public" ? "" : "brass"}">${d.access === "public" ? "عمومی" : "محرمانه"}</span><span class="tag ${d.status === "verified" ? "ok" : "warn"}">${d.status === "verified" ? "تأییدشده" : "در انتظار بررسی"}</span>${d.data ? `<a class="btn s xs" href="${d.data}" download="${esc(d.name)}">دریافت</a>` : ""}</div></div>`).join("")}</div>
      ${o.documents.some(d => d.access === "confidential" && !see) ? `<div class="note mt">${ic("lock")} ${fa(o.documents.filter(d => d.access === "confidential").length)} سند محرمانه در این پرونده وجود دارد که پس از تأیید دسترسی نمایش داده می‌شود.</div>` : ""}`;
    $("#p-conf").innerHTML = see ? `<div class="g2"><div class="card"><div class="row mb"><span class="tag ok">${ic("unlock")}دسترسی محرمانه فعال</span>${demo()}</div>
        ${kv([["مبنای ارزش‌گذاری", o.conf.basis], ["بدهی و تعهدات", o.conf.liabilities], ["شرایط مالک", o.conf.terms]])}</div>
        <div class="card"><span class="eyeb">صورت‌های تفصیلی</span>${kv(o.conf.detail)}<div class="note mt2">این اطلاعات مشمول توافق‌نامهٔ محرمانگی است و بازنشر آن مجاز نیست.</div></div></div>`
      : `<div class="lock"><h3>${ic("lock")}اطلاعات محرمانهٔ سرمایه‌گذاری</h3><p class="sm mt" style="color:var(--slate)">این بخش تنها برای سرمایه‌گذاران دارای توافق‌نامهٔ محرمانگی و دسترسی تأییدشده نمایش داده می‌شود.</p>
        <ul><li>مبنای دقیق ارزش‌گذاری و گزارش کارشناسی</li><li>صورت‌های مالی تفصیلی و کیفیت مطالبات</li><li>بدهی‌ها، وثایق و تعهدات حقوقی</li><li>شرایط و محدودیت‌های اعلام‌شدهٔ مالک</li><li>خلاصهٔ مذاکرات جاری پرونده</li></ul>
        <div class="row mt2">${acc ? `<span class="tag ${acc.status === "approved" ? "ok" : acc.status === "rejected" ? "risk" : "warn"}">درخواست شما: ${acc.status === "approved" ? "تأییدشده" : acc.status === "rejected" ? "رد شده" : "در انتظار بررسی"}</span>` : `<button class="btn b" id="reqAccess">${ic("lock")}درخواست دسترسی محرمانه</button>`}
        ${S().role !== "investor" ? `<span class="sm muted">برای درخواست دسترسی، نقش «سرمایه‌گذار» را از نوار بالا فعال کنید.</span>` : (inv(S().investor) || {}).nda !== "signed" ? `<a class="btn s" href="investor.html">امضای توافق‌نامهٔ محرمانگی</a>` : ""}</div></div>`;
    $("#p-neg").innerHTML = see ? (o.negotiations.length ? `<div class="tw"><table class="tbl"><thead><tr><th>طرف مذاکره</th><th>کانال</th><th>تاریخ</th><th>خلاصه</th><th>وضعیت</th></tr></thead><tbody>${o.negotiations.map(n => `<tr><td>${esc(n.party)}</td><td>${esc(n.channel)}</td><td class="n">${esc(n.date)}</td><td>${esc(n.summary)}</td><td><span class="tag ${n.status === "رد شده" ? "risk" : n.status === "در جریان" ? "warn" : ""}">${esc(n.status)}</span></td></tr>`).join("")}</tbody></table></div>` : empty("msg", "مذاکره‌ای ثبت نشده", "پس از اولین جلسه، سوابق اینجا ثبت می‌شود.", ""))
      : `<div class="lock"><h3>${ic("lock")}سوابق مذاکرات محرمانه است</h3><p class="sm mt" style="color:var(--slate)">نام طرفین، خلاصهٔ جلسات و وضعیت مذاکرات تنها با دسترسی تأییدشده قابل مشاهده است.</p></div>`;
    $("#p-status").innerHTML = `<div class="card"><span class="eyeb">وضعیت واگذاری</span><div class="tl mt">${o.timeline.map(t => `<div class="tli ${t.done ? "done" : t.now ? "now" : ""}"><span class="tld">${t.done ? ic("check") : ""}</span><div><b>${esc(t.label)}</b><small>${t.date ? esc(t.date) + " · " : ""}${esc(t.note)}</small></div></div>`).join("")}</div>
        <div class="note mt2">هر تغییر مرحله، توسط تیم معاملات آوند ثبت و به مالک و سرمایه‌گذاران دارای دسترسی اطلاع داده می‌شود.</div></div>`;
    tabsInit($("#dossier"));
    const rb = $("#reqAccess"); if (rb) rb.onclick = () => { requestAccess(o.id); render(); };
    const ub = $("#upBtn"); if (ub) ub.onclick = () => {
      modal(`<h3>بارگذاری سند</h3><p>سند به پروندهٔ ${o.id} افزوده می‌شود و پس از بررسی تیم حقوقی تأیید می‌گردد.</p>
        ${field("dcName", "عنوان سند", `<input class="inp" id="dcName" placeholder="مثلاً گزارش بازدید فنی">`, true, "عنوان را وارد کنید")}
        ${field("dcType", "نوع سند", `<select class="sel" id="dcType"><option>مالی</option><option>حقوقی</option><option>فنی</option><option>ارزیابی</option><option>عمومی</option></select>`)}
        ${field("dcAccess", "سطح دسترسی", `<select class="sel" id="dcAccess"><option value="confidential">محرمانه</option><option value="public">عمومی</option></select>`)}
        <div class="up mt" id="dcFile">${ic("up")}<b class="sm">انتخاب فایل</b><small>حداکثر ۶ مگابایت · تصاویر فشرده می‌شوند</small></div>
        <div class="row mt" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn p sm" id="dcGo">افزودن به پرونده</button></div>`);
      let picked = null;
      $("#dcFile").onclick = () => filePick(m => { picked = m; $("#dcFile").innerHTML = ic("check") + `<b class="sm">${esc(m.name)}</b><small>${esc(m.size)}</small>`; });
      $("#dcGo").onclick = () => { if (!setErr("dcName", val("dcName").length < 3)) return; if (!picked) { toast("فایل را انتخاب کنید", "warn"); return; }
        o.documents.push({ id: uid("DOC"), name: val("dcName") + " — " + picked.name, type: val("dcType"), size: picked.size, date: today(), access: val("dcAccess"), status: "pending", data: picked.data });
        save(); closeModal(); render(); toast("سند افزوده شد و در صف بررسی است"); };
    };
    $("#printBtn").onclick = () => window.print();
    $("#expBtn").onclick = () => download(o.id + ".json", JSON.stringify(see ? o : Object.assign({}, o, { conf: "محرمانه", negotiations: "محرمانه" }), null, 2));
    reveal();
  };
  render(); on("av:change", render);
}
/* ================= REVIVAL ================= */
if (page === "revival") {
  $("#caseStages").innerHTML = D.CASE_STAGES.map((s, i) => `<div class="stp ${i < 2 ? "done" : i === 2 ? "now" : ""}"><i>${fa(i + 1)}</i><b>${s[1]}</b><small>${["ثبت درخواست و اطلاعات پایه", "بررسی تناسب و ظرفیت", "عارضه‌یابی شش‌گانه", "تدوین برنامهٔ عملیاتی", "اجرا و پایش", "توسعه یا واگذاری"][i]}</small></div>`).join("");
  $("#domains").innerHTML = D.DOMAINS.map((d, i) => `<div class="card" data-r style="--d:${i * .04}s"><span class="ico brass">${ic(["users", "chart", "brief", "mega", "user", "link"][i])}</span><h3 style="margin-top:12px">${d[1]}</h3><p class="sm muted">${["ساختار، اختیارها و نظام تصمیم‌گیری", "نقدینگی، بدهی و چرخهٔ وصول", "ظرفیت فعال، تجهیزات و بهره‌وری", "کانال‌ها، بازار و تبدیل به درآمد", "مهارت، انگیزش و جبران خدمت", "تأمین، لجستیک و شبکهٔ توزیع"][i]}</p></div>`).join("");
  $("#experts").innerHTML = D.EXPERTS.map(e => `<div class="card hov" data-r><div class="row"><span class="ico">${ic("user")}</span><div><h3>${esc(e.name)}</h3><span class="xs muted">${esc(e.field)} · ${fa(e.years)} سال سابقه</span></div></div>
    <p class="sm muted mt">${esc(e.bio)}</p><div class="row mt"><span class="tag ${e.avail === "در دسترس" ? "ok" : "warn"}">${esc(e.avail)}</span><span class="tag brass">امتیاز ${fa(e.rating)}</span><button class="btn s xs" data-expert="${e.id}">درخواست معرفی</button></div></div>`).join("");
  $("#diagForm").onsubmit = e => {
    e.preventDefault(); let ok = true;
    ok = setErr("dgName", val("dgName").length < 3) && ok; ok = setErr("dgPhone", !okPhone(val("dgPhone"))) && ok;
    ok = setErr("dgBiz", val("dgBiz").length < 3) && ok; ok = setErr("dgRev", num(val("dgRev")) <= 0) && ok;
    if (!ok) { toast("خطاهای فرم را برطرف کنید", "bad"); return; }
    const c = repo.add("cases", { id: uid("CS"), business: val("dgBiz"), type: val("dgType"), cat: val("dgCat"), city: val("dgCity"), stage: "intake", owner: S().role === "owner" ? S().owner : "",
      fin: { revenue: num(val("dgRev")), costs: num(val("dgCost")), debt: num(val("dgDebt")), working: num(val("dgWork")), employees: num(val("dgEmp")), util: num(val("dgUtil")) },
      ops: { lines: num(val("dgLines")), shifts: num(val("dgShift")), equipAge: num(val("dgAge")), channels: val("dgChan"), issues: val("dgIssues").split("\n").filter(Boolean) },
      diag: [], plan: [], experts: [], note: val("dgNote") });
    addRequest(val("dgType") === "management" ? "management" : "diagnostics", c.id, val("dgName"), `تماس ${val("dgPhone")} · ${val("dgBiz")}`);
    e.target.reset(); $("#diagDone").hidden = false; $("#diagCode").textContent = c.id; toast("درخواست ثبت شد"); window.scrollTo({ top: $("#diagDone").offsetTop - 120, behavior: "smooth" });
  };
  const renderCases = () => {
    const list = db().cases;
    $("#cases").innerHTML = list.length ? `<div class="tw"><table class="tbl"><thead><tr><th>کد</th><th>مجموعه</th><th>نوع همکاری</th><th>شهر</th><th>مرحله</th><th>بهره‌برداری</th><th>متخصصان</th><th></th></tr></thead><tbody>${list.map(c => `<tr><td class="n">${c.id}</td><td>${esc(c.business)}</td><td>${c.type === "management" ? "مدیریت مجموعه" : "احیا"}</td><td>${esc(c.city)}</td>
      <td><span class="tag ${c.stage === "exit" ? "ok" : c.stage === "intake" ? "info" : "warn"}">${stageName(D.CASE_STAGES, c.stage)}</span></td><td class="n">${fa(c.fin.util)}٪</td><td class="n">${fa(c.experts.length)}</td><td><button class="btn s xs" data-case="${c.id}">پرونده</button></td></tr>`).join("")}</tbody></table></div>` : empty("folder", "پرونده‌ای ثبت نشده", "اولین درخواست عارضه‌یابی را ثبت کنید.", "");
  };
  document.addEventListener("click", e => {
    const ex = e.target.closest("[data-expert]"); if (ex) { const x = expert(ex.dataset.expert);
      modal(`<h3>درخواست معرفی متخصص</h3><p>${esc(x.name)} — ${esc(x.field)}</p>${field("exBiz", "نام مجموعه", `<input class="inp" id="exBiz">`, true, "نام مجموعه را وارد کنید")}${field("exNote", "موضوع همکاری", `<textarea class="ta" id="exNote"></textarea>`)}<div class="row mt" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn p sm" id="exGo">ثبت درخواست</button></div>`);
      $("#exGo").onclick = () => { if (!setErr("exBiz", val("exBiz").length < 3)) return; addRequest("expert", x.id, val("exBiz"), val("exNote")); closeModal(); toast("درخواست معرفی ثبت شد"); }; return; }
    const cb = e.target.closest("[data-case]"); if (cb) { const c = repo.find("cases", cb.dataset.case);
      drawer(c.business, c.id + " · " + stageName(D.CASE_STAGES, c.stage), "brief",
        `<div class="row">${demo()}<span class="tag">${c.type === "management" ? "مدیریت مجموعه" : "احیا"}</span><span class="tag">${esc(c.city)}</span></div>
        <span class="dsec">اطلاعات مالی و عملیاتی</span>${kv([["درآمد سالانه", B(c.fin.revenue)], ["هزینهٔ سالانه", B(c.fin.costs)], ["بدهی", B(c.fin.debt)], ["سرمایه در گردش", B(c.fin.working)], ["اشتغال", fa(c.fin.employees) + " نفر"], ["ظرفیت فعال", fa(c.fin.util) + "٪"], ["خطوط/واحدها", fa(c.ops.lines)], ["شیفت", fa(c.ops.shifts)], ["سن تجهیزات", fa(c.ops.equipAge) + " سال"], ["کانال فروش", c.ops.channels]])}
        ${c.ops.issues.length ? `<span class="dsec">مسائل اعلام‌شده</span><div class="row">${c.ops.issues.map(i => `<span class="tag warn">${esc(i)}</span>`).join("")}</div>` : ""}
        <span class="dsec">عارضه‌یابی</span>${c.diag.length ? c.diag.map(d => `<div class="card"><div class="between"><b class="sm">${(D.DOMAINS.find(x => x[0] === d[0]) || [, d[0]])[1]}</b><span class="tag ${d[1] === "high" ? "risk" : "warn"}">${d[1] === "high" ? "بحرانی" : "متوسط"}</span></div><p class="sm mt">${esc(d[2])}</p><p class="sm" style="color:var(--ok)">راهکار: ${esc(d[3])}</p></div>`).join("") : `<div class="note">عارضه‌یابی هنوز آغاز نشده است.</div>`}
        <span class="dsec">برنامهٔ اجرایی</span>${c.plan.length ? `<div class="doclist">${c.plan.map(p => `<div class="docrow"><div><div class="nm">${esc(p[0])}</div><div class="mt">${esc(p[1])} · سررسید ${esc(p[2])}</div></div><div class="act"><span class="tag ${p[3] === "done" ? "ok" : p[3] === "doing" ? "warn" : ""}">${p[3] === "done" ? "انجام شد" : p[3] === "doing" ? "در حال اجرا" : "در صف"}</span></div></div>`).join("")}</div>` : `<div class="note">برنامه‌ای تدوین نشده است.</div>`}
        <span class="dsec">متخصصان معرفی‌شده</span>${c.experts.length ? `<div class="row">${c.experts.map(x => `<span class="tag brass">${esc((expert(x) || {}).name || x)}</span>`).join("")}</div>` : `<div class="note">متخصصی معرفی نشده است.</div>`}
        <span class="dsec">وضعیت پرونده</span><div class="tl">${D.CASE_STAGES.map((s, i) => { const ci = D.CASE_STAGES.findIndex(x => x[0] === c.stage); return `<div class="tli ${i < ci ? "done" : i === ci ? "now" : ""}"><span class="tld">${i < ci ? ic("check") : ""}</span><div><b>${s[1]}</b><small>${i < ci ? "تکمیل شد" : i === ci ? "مرحلهٔ جاری" : "در انتظار"}</small></div></div>`; }).join("")}</div>`,
        `<button class="btn s" data-close>بستن</button>`); }
  });
  renderCases(); on("av:change", renderCases); reveal();
}
/* ================= GROWTH ================= */
if (page === "growth") {
  $("#services").innerHTML = D.GROWTH.map((g, i) => `<article class="svc" data-r style="--d:${i * .04}s"><div class="row"><span class="ico brass">${ic(g.icon)}</span><h3>${g.name}</h3></div>
    <ul>${g.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    ${kv([["قالب همکاری", g.model], ["مدل حق‌الزحمه", g.fee]])}
    <button class="btn p sm" data-svc="${g.id}">ثبت درخواست خدمت</button></article>`).join("");
  $("#consultants").innerHTML = D.EXPERTS.filter(e => ["مالی", "حقوقی", "بیمه", "مدیریتی"].includes(e.field)).map(e => `<div class="card hov" data-r><div class="row"><span class="ico">${ic("scale")}</span><div><h3>${esc(e.name)}</h3><span class="xs muted">مشاور ${esc(e.field)} · ${fa(e.years)} سال</span></div></div><p class="sm muted mt">${esc(e.bio)}</p><button class="btn s sm mt" data-consult="${e.id}">درخواست جلسهٔ مشاوره</button></div>`).join("");
  const svcModal = (gid) => { const g = D.GROWTH.find(x => x.id === gid);
    modal(`<h3>درخواست خدمت تخصصی</h3><p>${esc(g.name)}</p>
      ${field("svBiz", "نام کسب‌وکار", `<input class="inp" id="svBiz">`, true, "نام کسب‌وکار را وارد کنید")}
      ${field("svName", "نام مسئول پیگیری", `<input class="inp" id="svName">`, true, "نام را وارد کنید")}
      ${field("svPhone", "تماس", `<input class="inp" id="svPhone" inputmode="tel">`, true, "شمارهٔ معتبر وارد کنید")}
      ${field("svScope", "دامنهٔ کار", `<textarea class="ta" id="svScope" placeholder="بازار هدف، محصول، وضعیت فعلی فروش…"></textarea>`)}
      <div class="row mt" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn p sm" id="svGo">ثبت درخواست</button></div>`);
    $("#svGo").onclick = () => { let ok = true; ok = setErr("svBiz", val("svBiz").length < 3) && ok; ok = setErr("svName", val("svName").length < 3) && ok; ok = setErr("svPhone", !okPhone(val("svPhone"))) && ok; if (!ok) return;
      addRequest("service", g.name, val("svBiz"), `${val("svName")} · ${val("svPhone")} · ${val("svScope")}`); closeModal(); toast("درخواست خدمت ثبت شد"); }; };
  document.addEventListener("click", e => {
    const s = e.target.closest("[data-svc]"); if (s) { svcModal(s.dataset.svc); return; }
    const c = e.target.closest("[data-consult]"); if (c) { const x = expert(c.dataset.consult);
      modal(`<h3>درخواست جلسهٔ مشاوره</h3><p>${esc(x.name)} — مشاور ${esc(x.field)}</p>${field("cnName", "نام متقاضی", `<input class="inp" id="cnName">`, true, "نام را وارد کنید")}${field("cnPhone", "تماس", `<input class="inp" id="cnPhone" inputmode="tel">`, true, "شمارهٔ معتبر")}${field("cnTopic", "موضوع", `<textarea class="ta" id="cnTopic"></textarea>`)}<div class="row mt" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn p sm" id="cnGo">ثبت</button></div>`);
      $("#cnGo").onclick = () => { let ok = true; ok = setErr("cnName", val("cnName").length < 3) && ok; ok = setErr("cnPhone", !okPhone(val("cnPhone"))) && ok; if (!ok) return; addRequest("consult", x.id, val("cnName"), val("cnTopic")); closeModal(); toast("درخواست مشاوره ثبت شد"); }; }
  });
  $("#coopForm").onsubmit = e => { e.preventDefault(); let ok = true;
    ok = setErr("coBiz", val("coBiz").length < 3) && ok; ok = setErr("coName", val("coName").length < 3) && ok; ok = setErr("coPhone", !okPhone(val("coPhone"))) && ok; ok = setErr("coDesc", val("coDesc").length < 12) && ok;
    if (!ok) { toast("خطاهای فرم را برطرف کنید", "bad"); return; }
    addRequest("cooperation", val("coType"), val("coBiz"), `${val("coName")} · ${val("coPhone")} · ${val("coDesc")}`); e.target.reset(); toast("درخواست همکاری تجاری ثبت شد"); };
  $("#netForm").onsubmit = e => { e.preventDefault(); let ok = true;
    ok = setErr("ntBiz", val("ntBiz").length < 3) && ok; ok = setErr("ntPhone", !okPhone(val("ntPhone"))) && ok; ok = setErr("ntRegion", val("ntRegion").length < 3) && ok;
    if (!ok) { toast("خطاهای فرم را برطرف کنید", "bad"); return; }
    addRequest("network", val("ntChannel"), val("ntBiz"), `${val("ntPhone")} · مناطق: ${val("ntRegion")} · ${val("ntNote")}`); e.target.reset(); toast("درخواست توسعهٔ شبکهٔ فروش ثبت شد"); };
  reveal();
}
/* ================= SERVICES (arm 4) ================= */
if (page === "services") {
  $("#svcCats").innerHTML = D.SERVICE_CATS.map((c, i) => `<article class="svc" data-r style="--d:${i * .04}s"><div class="row"><span class="ico brass">${ic(["file", "grid", "building", "link", "shield", "user"][i])}</span><h3>${c.name}</h3></div>
    <ul>${c.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <div class="between"><span class="sm muted">کمیسیون از ارائه‌دهنده</span><b class="dsp" style="font-size:24px;color:var(--brass)">${fa(c.commission)}٪</b></div></article>`).join("");
  $("#commTable").innerHTML = D.SERVICE_CATS.map(c => `<tr><td>${c.name}</td><td class="n">${fa(c.commission)}٪</td><td class="n">${fa(1000000 * c.commission / 100)} تومان</td><td class="n">${fa(1000000 * (1 - c.commission / 100))} تومان</td></tr>`).join("");
  $("#calcCat").innerHTML = D.SERVICE_CATS.map(c => `<option value="${c.id}">${c.name}</option>`).join("");
  const calc = () => { const c = D.SERVICE_CATS.find(x => x.id === val("calcCat")) || D.SERVICE_CATS[0]; const p = num(val("calcPrice"));
    const comm = Math.round(p * c.commission / 100);
    $("#calcOut").innerHTML = [["مبلغ خدمت (پرداخت مشتری)", fa(p) + " تومان"], ["کارمزد مشتری بابت پلتفرم", "۰ تومان"], ["سهم چاره از ارائه‌دهنده", fa(comm) + " تومان"], ["خالص ارائه‌دهنده", fa(p - comm) + " تومان"]].map((r, i) => `<div class="between sm" style="padding:7px 0;${i === 3 ? "border-top:1px solid var(--line);font-weight:700;color:var(--navy)" : ""}"><span class="muted">${r[0]}</span><b>${r[1]}</b></div>`).join(""); };
  $("#calcCat").onchange = calc; $("#calcPrice").oninput = calc; calc();
  $("#catReq").onsubmit = e => { e.preventDefault(); let ok = true; ok = setErr("crName", val("crName").length < 3) && ok; ok = setErr("crDesc", val("crDesc").length < 10) && ok; if (!ok) return;
    addRequest("service-category", val("crName"), val("crName"), val("crDesc")); e.target.reset(); toast("پیشنهاد دستهٔ جدید ثبت شد"); };
  reveal();
}
/* ================= INVESTOR PANEL ================= */
if (page === "investor") {
  const render = () => {
    if (S().role !== "investor") { $("#gate").hidden = false; $("#body").hidden = true;
      $("#gate").innerHTML = empty("brief", "نقش سرمایه‌گذار فعال نیست", "برای مشاهدهٔ پنل، نقش خود را «سرمایه‌گذار» انتخاب کنید.", `<button class="btn p sm" id="asInv">ورود به‌عنوان سرمایه‌گذار</button>`);
      $("#asInv").onclick = () => { setS({ role: "investor" }); render(); }; reveal(); return; }
    $("#gate").hidden = true; $("#body").hidden = false;
    const me = inv(S().investor) || db().investors[0];
    $("#who").innerHTML = db().investors.map(i => `<option value="${i.id}" ${i.id === me.id ? "selected" : ""}>${i.id} — ${i.name}</option>`).join("");
    const myAccess = db().access.filter(a => a.investor === me.id);
    const myDeals = db().deals.filter(d => d.investor === me.id);
    const matched = db().opportunities.filter(o => me.sectors.includes(o.cat) && o.capital >= me.ticket[0] && o.capital <= me.ticket[1]);
    $("#kpis").innerHTML = [["پروندهٔ منطبق", fa(matched.length), ""], ["دسترسی محرمانه", fa(myAccess.filter(a => a.status === "approved").length), "brass"], ["معاملات فعال", fa(myDeals.filter(d => d.stage !== "closed").length), ""], ["وضعیت NDA", me.nda === "signed" ? "امضا شده" : me.nda === "pending" ? "در انتظار" : "امضا نشده", me.nda === "signed" ? "ok" : "risk"]].map(k => `<div class="kpi ${k[2]}"><b>${esc(k[1])}</b><span>${k[0]}</span></div>`).join("");
    $("#profile").innerHTML = kv([["نوع", me.type], ["شرکت", me.company], ["دامنهٔ سرمایه", `${fa(me.ticket[0])} تا ${fa(me.ticket[1])} میلیارد تومان`], ["بخش‌های هدف", me.sectors.map(catName).join("، ")], ["مناطق", me.regions.join("، ")], ["ریسک‌پذیری", riskTag(me.risk)[1]], ["افق سرمایه‌گذاری", me.horizon], ["احراز هویت", me.verified ? "تأییدشده" : "در انتظار"]]) +
      `<div class="note mt2">${esc(me.note)}</div>` + (me.nda !== "signed" ? `<button class="btn b mt" id="signNda">${ic("lock")}امضای توافق‌نامهٔ محرمانگی</button>` : `<div class="note ok mt2">${ic("check")} توافق‌نامهٔ محرمانگی امضا شده است.</div>`);
    $("#matched").innerHTML = matched.length ? matched.map(oppCard).join("") : empty("search", "پروندهٔ منطبقی نیست", "دامنهٔ سرمایه یا بخش‌های هدف را در پروفایل تغییر دهید.", `<a class="btn s sm" href="market.html">مشاهدهٔ همهٔ پرونده‌ها</a>`);
    $("#accessList").innerHTML = myAccess.length ? `<div class="tw"><table class="tbl"><thead><tr><th>پرونده</th><th>تاریخ درخواست</th><th>وضعیت</th><th></th></tr></thead><tbody>${myAccess.map(a => `<tr><td>${esc((opp(a.opp) || {}).title || a.opp)}</td><td class="n">${esc(a.date)}</td><td><span class="tag ${a.status === "approved" ? "ok" : a.status === "rejected" ? "risk" : "warn"}">${a.status === "approved" ? "تأییدشده" : a.status === "rejected" ? "رد شده" : "در انتظار"}</span></td><td><a class="btn s xs" href="opportunity.html?id=${a.opp}">پرونده</a></td></tr>`).join("")}</tbody></table></div>` : empty("lock", "درخواستی ثبت نشده", "از صفحهٔ هر پرونده، دسترسی محرمانه درخواست کنید.", "");
    $("#myDeals").innerHTML = myDeals.length ? `<div class="tw"><table class="tbl"><thead><tr><th>کد</th><th>پرونده</th><th>مرحله</th><th>مبلغ</th><th>احتمال</th><th>آخرین به‌روزرسانی</th></tr></thead><tbody>${myDeals.map(d => `<tr><td class="n">${d.id}</td><td>${esc((opp(d.opp) || {}).title || "")}</td><td><span class="tag">${stageName(D.DEAL_STAGES, d.stage)}</span></td><td class="n">${B(d.value)}</td><td class="n">${fa(d.prob)}٪</td><td class="n">${esc(d.updated)}</td></tr>`).join("")}</tbody></table></div>` : empty("folder", "معامله‌ای ثبت نشده", "پس از اعلام علاقه به یک پرونده، معامله ایجاد می‌شود.", "");
    const sb = $("#signNda"); if (sb) sb.onclick = () => { repo.patch("investors", me.id, { nda: "signed", verified: true }); toast("توافق‌نامهٔ محرمانگی امضا شد"); render(); };
    reveal();
  };
  $("#who").onchange = e => { setS({ investor: e.target.value }); render(); };
  $("#prefForm").onsubmit = e => { e.preventDefault(); const me = inv(S().investor); if (!me) return;
    repo.patch("investors", me.id, { ticket: [num(val("pfMin")), num(val("pfMax"))], sectors: $$("[data-sec]:checked").map(x => x.dataset.sec), risk: val("pfRisk"), horizon: val("pfHorizon") });
    toast("ترجیحات سرمایه‌گذاری به‌روزرسانی شد"); render(); };
  const me0 = inv(S().investor) || db().investors[0];
  $("#secBoxes").innerHTML = D.CATS.map(c => `<label class="check"><input type="checkbox" data-sec="${c.id}" ${me0.sectors.includes(c.id) ? "checked" : ""}><span>${c.name}</span></label>`).join("");
  $("#pfMin").value = me0.ticket[0]; $("#pfMax").value = me0.ticket[1]; $("#pfRisk").value = me0.risk; $("#pfHorizon").value = me0.horizon;
  render(); on("av:change", () => { if (!A.ctx()) render(); });
}
/* ================= OWNER PANEL ================= */
if (page === "owner") {
  const render = () => {
    if (S().role !== "owner") { $("#gate").hidden = false; $("#body").hidden = true;
      $("#gate").innerHTML = empty("building", "نقش مالک دارایی فعال نیست", "برای مشاهدهٔ پنل، نقش خود را «مالک دارایی» انتخاب کنید.", `<button class="btn p sm" id="asOwn">ورود به‌عنوان مالک</button>`);
      $("#asOwn").onclick = () => { setS({ role: "owner" }); render(); }; reveal(); return; }
    $("#gate").hidden = true; $("#body").hidden = false;
    const me = own(S().owner) || db().owners[0];
    $("#who").innerHTML = db().owners.map(o => `<option value="${o.id}" ${o.id === me.id ? "selected" : ""}>${o.id} — ${o.name}</option>`).join("");
    const mine = db().opportunities.filter(o => me.assets.includes(o.id));
    const deals = db().deals.filter(d => me.assets.includes(d.opp));
    const cases = db().cases.filter(c => c.owner === me.id);
    $("#kpis").innerHTML = [["دارایی‌های ثبت‌شده", fa(mine.length), ""], ["ارزش کل", fa(mine.reduce((a, o) => a + o.value, 0)), "brass"], ["علاقه‌مندی سرمایه‌گذار", fa(deals.length), ""], ["پروندهٔ احیا/مدیریت", fa(cases.length), "ok"]].map(k => `<div class="kpi ${k[2]}"><b>${esc(k[1])}</b><span>${k[0]}${k[0] === "ارزش کل" ? " (میلیارد)" : ""}</span></div>`).join("");
    $("#myAssets").innerHTML = mine.length ? mine.map(o => `<article class="opp" data-r><div class="opp-h"><span class="ico">${ic("building")}</span><div><h3>${esc(o.title)}</h3><span class="ref">${o.id}</span></div></div>
      <div class="opp-b"><div class="row"><span class="tag ${stageTag(o.stage)}">${stageName(D.STAGES, o.stage)}</span>${demo()}</div>
        ${kv([["ارزش تقریبی", B(o.value)], ["سرمایهٔ موردنیاز", B(o.capital)], ["مستندات", fa(o.documents.length) + " سند"], ["در انتظار تأیید", fa(o.documents.filter(d => d.status === "pending").length) + " سند"]])}
        <div class="bar"><i data-bar="${(D.STAGES.findIndex(s => s[0] === o.stage) + 1) / 6 * 100}"></i></div></div>
      <div class="opp-f"><a class="btn p sm" href="opportunity.html?id=${o.id}">پروندهٔ دیجیتال</a><button class="btn s sm" data-updoc="${o.id}">بارگذاری سند</button></div></article>`).join("") : empty("folder", "دارایی ثبت نشده", "اولین دارایی خود را ثبت کنید.", "");
    $("#interest").innerHTML = deals.length ? `<div class="tw"><table class="tbl"><thead><tr><th>پرونده</th><th>سرمایه‌گذار</th><th>مرحله</th><th>مبلغ پیشنهادی</th><th>وضعیت</th></tr></thead><tbody>${deals.map(d => `<tr><td>${esc((opp(d.opp) || {}).title || "")}</td><td>${esc((inv(d.investor) || {}).name || "")}</td><td><span class="tag">${stageName(D.DEAL_STAGES, d.stage)}</span></td><td class="n">${B(d.value)}</td><td class="n">${fa(d.prob)}٪</td></tr>`).join("")}</tbody></table></div>` : empty("users", "علاقه‌مندی ثبت نشده", "پس از عرضهٔ پرونده، درخواست‌ها اینجا نمایش داده می‌شود.", "");
    $("#myCases").innerHTML = cases.length ? `<div class="tw"><table class="tbl"><thead><tr><th>کد</th><th>مجموعه</th><th>نوع</th><th>مرحله</th><th>ظرفیت فعال</th></tr></thead><tbody>${cases.map(c => `<tr><td class="n">${c.id}</td><td>${esc(c.business)}</td><td>${c.type === "management" ? "مدیریت" : "احیا"}</td><td><span class="tag warn">${stageName(D.CASE_STAGES, c.stage)}</span></td><td class="n">${fa(c.fin.util)}٪</td></tr>`).join("")}</tbody></table></div>` : empty("brief", "پروندهٔ احیا ندارید", "از صفحهٔ احیا و مدیریت درخواست ثبت کنید.", `<a class="btn s sm" href="revival.html">درخواست عارضه‌یابی</a>`);
    reveal();
  };
  $("#who").onchange = e => { setS({ owner: e.target.value }); render(); };
  $("#assetForm").onsubmit = e => {
    e.preventDefault(); let ok = true;
    ok = setErr("asTitle", val("asTitle").length < 3) && ok; ok = setErr("asValue", num(val("asValue")) <= 0) && ok; ok = setErr("asCap", num(val("asCap")) <= 0) && ok; ok = setErr("asSummary", val("asSummary").length < 20) && ok;
    if (!ok) { toast("خطاهای فرم را برطرف کنید", "bad"); return; }
    const me = own(S().owner) || db().owners[0];
    const id = uid("AV");
    const o = { id, title: val("asTitle"), cat: val("asCat"), domain: val("asDomain") || catName(val("asCat")), city: val("asCity"), stage: "screening", value: num(val("asValue")), capital: num(val("asCap")), equity: val("asModel"), models: [val("asModel")], risk: "mid",
      summary: val("asSummary"), highlights: ["پروندهٔ تازه ثبت‌شده؛ در حال تکمیل مستندات"], specs: [["وضعیت", "در انتظار بازدید کارشناسی"]], fin: [["ارزش اعلامی مالک", B(num(val("asValue")))], ["سرمایهٔ موردنیاز", B(num(val("asCap")))]], risks: ["ارزیابی کارشناسی هنوز انجام نشده است."],
      conf: { basis: "در حال تدوین", liabilities: val("asDebt") || "اعلام نشده", terms: val("asTerms") || "اعلام نشده", detail: [] },
      evaluation: { score: 0, method: "در صف ارزیابی", analyst: "کمیتهٔ ارزیابی آوند", date: "—", criteria: [], notes: ["پرونده در مرحلهٔ غربالگری است."] },
      documents: [{ id: uid("DOC"), name: "خلاصهٔ اعلامی مالک.pdf", type: "عمومی", size: "۱۲۰ کیلوبایت", date: today(), access: "public", status: "pending" }],
      timeline: D.STAGES.map((s, i) => ({ stage: s[0], label: s[1], date: i === 0 ? today() : "", note: i === 0 ? "مرحلهٔ جاری" : "در انتظار", done: false, now: i === 0 })), negotiations: [], demo: true };
    repo.add("opportunities", o); me.assets.push(id); save();
    addRequest("asset", id, me.name, "ثبت دارایی جدید برای بررسی و ارزش‌گذاری");
    e.target.reset(); toast("دارایی ثبت شد و در صف غربالگری است"); render();
  };
  document.addEventListener("click", e => { const b = e.target.closest("[data-updoc]"); if (!b) return; const o = opp(b.dataset.updoc);
    filePick(m => { o.documents.push({ id: uid("DOC"), name: m.name, type: "حقوقی", size: m.size, date: today(), access: "confidential", status: "pending", data: m.data }); save(); toast("سند بارگذاری شد و در صف بررسی است"); render(); }); });
  render(); on("av:change", () => { if (!A.ctx()) render(); });
}
/* ================= CONSOLE ================= */
if (page === "console") {
  let tab = "overview";
  const gate = () => { if (S().role !== "staff") { $("#gate").hidden = false; $("#body").hidden = true;
      $("#gate").innerHTML = empty("grid", "دسترسی کارشناسی لازم است", "برای ورود به کنسول، نقش «کارشناس آوند» را فعال کنید.", `<button class="btn p sm" id="asStaff">ورود به کنسول</button>`);
      $("#asStaff").onclick = () => { setS({ role: "staff" }); render(); }; reveal(); return false; } $("#gate").hidden = true; $("#body").hidden = false; return true; };
  const render = () => {
    if (!gate()) return;
    $$("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === tab));
    const d = db(), pane = $("#pane");
    if (tab === "overview") {
      const pipe = d.deals.filter(x => x.stage !== "closed"), tot = pipe.reduce((a, x) => a + x.value, 0), w = Math.round(pipe.reduce((a, x) => a + x.value * x.prob / 100, 0));
      const byCat = D.CATS.map(c => ({ c, v: d.opportunities.filter(o => o.cat === c.id).reduce((a, o) => a + o.value, 0) })).filter(x => x.v);
      const mx = Math.max(1, ...byCat.map(x => x.v));
      const hues = ["#0F2438", "#2C5170", "#8A6A2F", "#1F6F4A", "#8A6412", "#9E2B2B", "#1D5B8F", "#4A5C6A"];
      const funnel = D.DEAL_STAGES.map(s => [s[1], d.deals.filter(x => x.stage === s[0]).length]);
      const fm = Math.max(1, ...funnel.map(f => f[1]));
      pane.innerHTML = `<div class="kpis"><div class="kpi"><b>${fa(d.opportunities.length)}</b><span>پروندهٔ دارایی</span></div><div class="kpi brass"><b>${fa(tot)}</b><span>ارزش خط لوله (میلیارد)</span></div><div class="kpi ok"><b>${fa(w)}</b><span>ارزش وزن‌دار (میلیارد)</span></div><div class="kpi risk"><b>${fa(d.access.filter(a => a.status === "pending").length)}</b><span>درخواست دسترسی در صف</span></div></div>
        <div class="g2"><div class="chart"><h4>ارزش دارایی به تفکیک دسته ${demo()}</h4><div class="bars">${byCat.map((x, i) => `<div class="bcol"><b>${fa(x.v)}</b><i data-h="${x.v / mx * 100}" style="background:${hues[i % 8]}"></i><small>${esc(x.c.name.split(" ")[0])}</small></div>`).join("")}</div></div>
        <div class="chart"><h4>خط لولهٔ معاملات</h4><div class="funnel">${funnel.map((f, i) => `<div class="fst"><span>${f[0]}</span><span class="fbar"><i data-w="${f[1] / fm * 100}" style="background:${hues[i]}"></i></span><b>${fa(f[1])}</b></div>`).join("")}</div>
          <div class="legend mt2">${D.STAGES.map((s, i) => { const n = d.opportunities.filter(o => o.stage === s[0]).length; return `<div class="lgr"><i style="background:${hues[i]}"></i>${s[1]}<b>${fa(n)}</b></div>`; }).join("")}</div></div></div>`;
      requestAnimationFrame(() => { $$("[data-h]", pane).forEach(i => i.style.height = i.dataset.h + "%"); $$("[data-w]", pane).forEach(i => i.style.width = i.dataset.w + "%"); });
    }
    if (tab === "deals") {
      pane.innerHTML = `<div class="between mb"><span class="eyeb" style="margin:0">مدیریت معاملات — کارت‌ها را بین ستون‌ها بکشید</span><div class="row"><button class="btn s sm" id="newDeal">${ic("plus")}معاملهٔ جدید</button><button class="btn s sm" id="expDeals">${ic("down")}CSV</button></div></div>
        <div class="board" id="board">${D.DEAL_STAGES.map(s => { const list = d.deals.filter(x => x.stage === s[0]);
          return `<div class="col" data-stage="${s[0]}"><div class="col-h"><b>${s[1]}</b><span>${fa(list.length)} · ${fa(list.reduce((a, x) => a + x.value, 0))}</span></div>
            ${list.map(x => `<div class="deal" draggable="true" data-deal="${x.id}"><b>${esc((opp(x.opp) || {}).title || x.opp)}</b><small>${esc((inv(x.investor) || {}).name || "")}</small><small>${esc(x.note)}</small><div class="v">${B(x.value)} · ${fa(x.prob)}٪</div>
              <div class="row mt" style="gap:5px"><button class="btn s xs" data-dealopen="${x.id}">جزئیات</button><select class="sel" data-dealmove="${x.id}" style="width:auto;padding:4px 26px 4px 8px;font-size:11px">${D.DEAL_STAGES.map(z => `<option value="${z[0]}" ${z[0] === x.stage ? "selected" : ""}>${z[1]}</option>`).join("")}</select></div></div>`).join("")}</div>`; }).join("")}</div>`;
      let dragId = null;
      $$(".deal", pane).forEach(el => { el.addEventListener("dragstart", e => { dragId = el.dataset.deal; el.classList.add("drag"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragId); });
        el.addEventListener("dragend", () => { el.classList.remove("drag"); $$(".col", pane).forEach(c => c.classList.remove("over")); }); });
      $$(".col", pane).forEach(col => { col.addEventListener("dragover", e => { e.preventDefault(); col.classList.add("over"); });
        col.addEventListener("dragleave", () => col.classList.remove("over"));
        col.addEventListener("drop", e => { e.preventDefault(); col.classList.remove("over"); const id = dragId || e.dataTransfer.getData("text/plain"); if (!id) return;
          repo.patch("deals", id, { stage: col.dataset.stage, updated: today(), prob: col.dataset.stage === "closed" ? 100 : undefined }); toast("مرحلهٔ معامله به‌روزرسانی شد"); render(); }); });
      $$("[data-dealmove]", pane).forEach(s => s.onchange = () => { repo.patch("deals", s.dataset.dealmove, { stage: s.value, updated: today() }); render(); });
      $("#expDeals").onclick = () => csv([["کد", "پرونده", "سرمایه‌گذار", "مرحله", "مبلغ", "احتمال", "به‌روزرسانی"], ...d.deals.map(x => [x.id, (opp(x.opp) || {}).title, (inv(x.investor) || {}).name, stageName(D.DEAL_STAGES, x.stage), x.value, x.prob, x.updated])], "deals.csv");
      $("#newDeal").onclick = () => { modal(`<h3>معاملهٔ جدید</h3>${field("ndOpp", "پرونده", `<select class="sel" id="ndOpp">${d.opportunities.map(o => `<option value="${o.id}">${o.id} — ${o.title}</option>`).join("")}</select>`)}${field("ndInv", "سرمایه‌گذار", `<select class="sel" id="ndInv">${d.investors.map(i => `<option value="${i.id}">${i.id} — ${i.name}</option>`).join("")}</select>`)}${field("ndVal", "مبلغ (میلیارد تومان)", `<input class="inp" id="ndVal" inputmode="numeric" value="50">`)}<div class="row mt" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn p sm" id="ndGo">ایجاد</button></div>`);
        $("#ndGo").onclick = () => { const v = num(val("ndVal")); if (v <= 0) { setErr("ndVal", true); return; } repo.add("deals", { id: uid("DL"), opp: val("ndOpp"), investor: val("ndInv"), stage: "intro", value: v, prob: 15, updated: today(), note: "معاملهٔ جدید ایجاد شد." }); closeModal(); render(); toast("معامله ایجاد شد"); }; };
    }
    if (tab === "investors") {
      pane.innerHTML = `<div class="filters"><div class="search">${ic("search")}<input id="ivQ" placeholder="جست‌وجوی نام یا شرکت…"></div>
        <select class="sel" id="ivSec" style="max-width:200px"><option value="all">همهٔ بخش‌ها</option>${D.CATS.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}</select>
        <select class="sel" id="ivNda" style="max-width:170px"><option value="all">همهٔ وضعیت‌ها</option><option value="signed">NDA امضاشده</option><option value="pending">در انتظار</option><option value="none">بدون NDA</option></select>
        <button class="btn s sm" id="expIv">${ic("down")}CSV</button></div><div id="ivRows"></div>`;
      const rows = () => { const q = ($("#ivQ").value || "").trim(), sec = $("#ivSec").value, nd = $("#ivNda").value;
        const list = d.investors.filter(i => (sec === "all" || i.sectors.includes(sec)) && (nd === "all" || i.nda === nd) && (!q || (i.name + i.company).includes(q)));
        $("#ivRows").innerHTML = list.length ? `<div class="tw"><table class="tbl"><thead><tr><th>کد</th><th>نام</th><th>نوع</th><th>دامنهٔ سرمایه</th><th>بخش‌ها</th><th>NDA</th><th>احراز</th><th></th></tr></thead><tbody>${list.map(i => `<tr><td class="n">${i.id}</td><td>${esc(i.name)}</td><td>${i.type}</td><td class="n">${fa(i.ticket[0])}–${fa(i.ticket[1])}</td><td class="xs">${i.sectors.map(catName).join("، ")}</td><td><span class="tag ${i.nda === "signed" ? "ok" : i.nda === "pending" ? "warn" : ""}">${i.nda === "signed" ? "امضا" : i.nda === "pending" ? "در انتظار" : "ندارد"}</span></td><td>${i.verified ? '<span class="tag ok">تأیید</span>' : '<span class="tag warn">در صف</span>'}</td><td><button class="btn s xs" data-iv="${i.id}">پروفایل</button></td></tr>`).join("")}</tbody></table></div>` : empty("users", "سرمایه‌گذاری یافت نشد", "فیلترها را تغییر دهید.", ""); };
      rows(); $("#ivQ").oninput = debounce(rows, 120); $("#ivSec").onchange = rows; $("#ivNda").onchange = rows;
      $("#expIv").onclick = () => csv([["کد", "نام", "نوع", "حداقل", "حداکثر", "بخش‌ها", "NDA"], ...d.investors.map(i => [i.id, i.name, i.type, i.ticket[0], i.ticket[1], i.sectors.map(catName).join("|"), i.nda])], "investors.csv");
    }
    if (tab === "crm") {
      const contacts = [...d.investors.map(i => ({ id: i.id, name: i.name, kind: "سرمایه‌گذار", phone: i.phone, email: i.email })), ...d.owners.map(o => ({ id: o.id, name: o.name, kind: "مالک دارایی", phone: o.phone, email: "—" }))];
      pane.innerHTML = `<div class="between mb"><span class="eyeb" style="margin:0">مدیریت ارتباط با مشتری</span><button class="btn s sm" id="addAct">${ic("plus")}ثبت فعالیت</button></div>
        <div class="g2"><div class="tw"><table class="tbl"><thead><tr><th>مخاطب</th><th>نوع</th><th>تماس</th><th></th></tr></thead><tbody>${contacts.map(c => `<tr><td>${esc(c.name)}</td><td>${c.kind}</td><td class="n">${esc(c.phone)}</td><td><button class="btn s xs" data-contact="${c.id}">سوابق</button></td></tr>`).join("")}</tbody></table></div>
        <div class="card"><span class="eyeb">آخرین فعالیت‌ها</span><div class="doclist mt">${d.activities.slice(0, 8).map(a => `<div class="docrow"><span class="ico">${ic("msg")}</span><div><div class="nm">${esc(a.type)} — ${esc((contacts.find(c => c.id === a.contact) || {}).name || a.contact)}</div><div class="mt">${esc(a.date)} · ${esc(a.by)}</div><div class="sm mt">${esc(a.summary)}</div></div></div>`).join("")}</div></div></div>`;
      $("#addAct").onclick = () => { modal(`<h3>ثبت فعالیت</h3>${field("acContact", "مخاطب", `<select class="sel" id="acContact">${contacts.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select>`)}${field("acType", "نوع", `<select class="sel" id="acType"><option>تماس</option><option>جلسه</option><option>ایمیل</option><option>یادداشت</option></select>`)}${field("acSum", "شرح", `<textarea class="ta" id="acSum"></textarea>`, true, "شرح را بنویسید")}<div class="row mt" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn p sm" id="acGo">ثبت</button></div>`);
        $("#acGo").onclick = () => { if (!setErr("acSum", val("acSum").length < 5)) return; repo.add("activities", { id: uid("AC"), contact: val("acContact"), type: val("acType"), date: today(), summary: val("acSum"), by: "کارشناس آوند" }); closeModal(); render(); toast("فعالیت ثبت شد"); }; };
    }
    if (tab === "contracts") {
      pane.innerHTML = `<div class="between mb"><span class="eyeb" style="margin:0">قراردادها و مذاکرات</span><button class="btn s sm" id="addCt">${ic("plus")}قرارداد جدید</button></div>
        <div class="tw mb"><table class="tbl"><thead><tr><th>کد</th><th>معامله</th><th>نوع</th><th>مبلغ</th><th>تاریخ</th><th>وضعیت</th><th>بندها</th><th></th></tr></thead><tbody>${d.contracts.map(c => `<tr><td class="n">${c.id}</td><td class="n">${c.deal}</td><td>${esc(c.type)}</td><td class="n">${c.value ? B(c.value) : "—"}</td><td class="n">${esc(c.date)}</td>
          <td><span class="tag ${c.status === "signed" ? "ok" : c.status === "review" ? "warn" : ""}">${c.status === "signed" ? "امضا شده" : c.status === "review" ? "در بررسی" : "پیش‌نویس"}</span></td><td class="xs">${c.clauses.map(esc).join("، ")}</td>
          <td>${c.status !== "signed" ? `<button class="btn s xs" data-sign="${c.id}">ثبت امضا</button>` : ""}</td></tr>`).join("")}</tbody></table></div>
        <h4 class="mb">سوابق مذاکرات پرونده‌ها</h4><div class="tw"><table class="tbl"><thead><tr><th>پرونده</th><th>طرف</th><th>کانال</th><th>تاریخ</th><th>خلاصه</th><th>وضعیت</th></tr></thead><tbody>${d.opportunities.flatMap(o => o.negotiations.map(n => `<tr><td>${esc(o.title)}</td><td>${esc(n.party)}</td><td>${esc(n.channel)}</td><td class="n">${esc(n.date)}</td><td>${esc(n.summary)}</td><td><span class="tag ${n.status === "رد شده" ? "risk" : "warn"}">${esc(n.status)}</span></td></tr>`)).join("")}</tbody></table></div>`;
      $("#addCt").onclick = () => { modal(`<h3>قرارداد جدید</h3>${field("ctDeal", "معامله", `<select class="sel" id="ctDeal">${d.deals.map(x => `<option value="${x.id}">${x.id} — ${esc((opp(x.opp) || {}).title || "")}</option>`).join("")}</select>`)}${field("ctType", "نوع", `<select class="sel" id="ctType"><option>توافق‌نامه محرمانگی</option><option>قرارداد کارگزاری</option><option>قرارداد ارزیابی</option><option>قرارداد واگذاری سهام</option><option>قرارداد بهره‌برداری</option><option>مشارکت‌نامه</option></select>`)}${field("ctVal", "مبلغ (میلیارد)", `<input class="inp" id="ctVal" inputmode="numeric" value="0">`)}<div class="row mt" style="justify-content:flex-end"><button class="btn s sm" data-close>انصراف</button><button class="btn p sm" id="ctGo">ایجاد</button></div>`);
        $("#ctGo").onclick = () => { repo.add("contracts", { id: uid("CT"), deal: val("ctDeal"), type: val("ctType"), status: "draft", date: today(), value: num(val("ctVal")), clauses: ["محرمانگی", "شرط فسخ", "داوری"] }); closeModal(); render(); toast("قرارداد ایجاد شد"); }; };
    }
    if (tab === "cases") {
      pane.innerHTML = `<div class="tw"><table class="tbl"><thead><tr><th>کد</th><th>مجموعه</th><th>نوع</th><th>مرحله</th><th>درآمد</th><th>ظرفیت</th><th>متخصص</th><th>تغییر مرحله</th></tr></thead><tbody>${d.cases.map(c => `<tr><td class="n">${c.id}</td><td>${esc(c.business)}</td><td>${c.type === "management" ? "مدیریت" : "احیا"}</td><td><span class="tag warn">${stageName(D.CASE_STAGES, c.stage)}</span></td><td class="n">${fa(c.fin.revenue)}</td><td class="n">${fa(c.fin.util)}٪</td><td class="n">${fa(c.experts.length)}</td>
        <td><select class="sel" data-casestage="${c.id}">${D.CASE_STAGES.map(s => `<option value="${s[0]}" ${s[0] === c.stage ? "selected" : ""}>${s[1]}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>`;
      $$("[data-casestage]", pane).forEach(s => s.onchange = () => { repo.patch("cases", s.dataset.casestage, { stage: s.value }); toast("مرحلهٔ پرونده به‌روزرسانی شد"); render(); });
    }
    if (tab === "queue") {
      const pendingDocs = d.opportunities.flatMap(o => o.documents.filter(x => x.status === "pending").map(x => ({ o, x })));
      pane.innerHTML = `<div class="g2"><div><h4 class="mb">درخواست‌های دسترسی محرمانه</h4>${d.access.filter(a => a.status === "pending").length ? `<div class="tw"><table class="tbl"><thead><tr><th>سرمایه‌گذار</th><th>پرونده</th><th>تاریخ</th><th></th></tr></thead><tbody>${d.access.filter(a => a.status === "pending").map(a => `<tr><td>${esc((inv(a.investor) || {}).name || "")}</td><td>${esc((opp(a.opp) || {}).title || "")}</td><td class="n">${esc(a.date)}</td><td><div class="row"><button class="btn p xs" data-acc="${a.id}|approved">تأیید</button><button class="btn d xs" data-acc="${a.id}|rejected">رد</button></div></td></tr>`).join("")}</tbody></table></div>` : empty("lock", "درخواستی در صف نیست", "همهٔ درخواست‌ها بررسی شده‌اند.", "")}</div>
        <div><h4 class="mb">اسناد در انتظار تأیید</h4>${pendingDocs.length ? `<div class="doclist">${pendingDocs.map(p => `<div class="docrow"><span class="ico">${ic("file")}</span><div><div class="nm">${esc(p.x.name)}</div><div class="mt">${esc(p.o.title)} · ${esc(p.x.date)}</div></div><div class="act"><button class="btn p xs" data-doc="${p.o.id}|${p.x.id}">تأیید سند</button></div></div>`).join("")}</div>` : empty("file", "سندی در صف نیست", "همهٔ اسناد بررسی شده‌اند.", "")}</div></div>
        <h4 class="mt2 mb">درخواست‌های ثبت‌شده</h4><div class="tw"><table class="tbl"><thead><tr><th>کد</th><th>نوع</th><th>ارجاع</th><th>متقاضی</th><th>تاریخ</th><th>وضعیت</th><th></th></tr></thead><tbody>${d.requests.map(r => `<tr><td class="n">${r.id}</td><td>${esc(r.kind)}</td><td>${esc(r.ref)}</td><td>${esc(r.name)}</td><td class="n">${esc(r.date)}</td><td><span class="tag ${r.status === "accepted" ? "ok" : r.status === "rejected" ? "risk" : "warn"}">${r.status === "accepted" ? "پذیرفته" : r.status === "rejected" ? "رد" : r.status === "reviewing" ? "در بررسی" : "جدید"}</span></td>
        <td><select class="sel" data-req="${r.id}"><option value="new" ${r.status === "new" ? "selected" : ""}>جدید</option><option value="reviewing" ${r.status === "reviewing" ? "selected" : ""}>در بررسی</option><option value="accepted" ${r.status === "accepted" ? "selected" : ""}>پذیرفته</option><option value="rejected" ${r.status === "rejected" ? "selected" : ""}>رد</option></select></td></tr>`).join("")}</tbody></table></div>`;
      $$("[data-req]", pane).forEach(s => s.onchange = () => { repo.patch("requests", s.dataset.req, { status: s.value }); toast("وضعیت درخواست به‌روزرسانی شد"); });
    }
    if (tab === "reports") {
      const byStage = D.STAGES.map(s => ({ s, n: d.opportunities.filter(o => o.stage === s[0]).length, v: d.opportunities.filter(o => o.stage === s[0]).reduce((a, o) => a + o.value, 0) }));
      const closed = d.deals.filter(x => x.stage === "closed");
      pane.innerHTML = `<div class="kpis"><div class="kpi"><b>${fa(d.opportunities.reduce((a, o) => a + o.value, 0))}</b><span>ارزش کل پرونده‌ها (میلیارد)</span></div><div class="kpi brass"><b>${fa(d.opportunities.reduce((a, o) => a + o.capital, 0))}</b><span>سرمایهٔ موردنیاز کل</span></div><div class="kpi ok"><b>${fa(closed.length)}</b><span>معاملهٔ نهایی‌شده</span></div><div class="kpi"><b>${fa(Math.round(closed.length / Math.max(1, d.deals.length) * 100))}٪</b><span>نرخ تبدیل</span></div></div>
        <div class="tw mb"><table class="tbl"><thead><tr><th>مرحله</th><th>تعداد پرونده</th><th>ارزش (میلیارد)</th><th>سرمایهٔ موردنیاز</th></tr></thead><tbody>${byStage.map(x => `<tr><td>${x.s[1]}</td><td class="n">${fa(x.n)}</td><td class="n">${fa(x.v)}</td><td class="n">${fa(d.opportunities.filter(o => o.stage === x.s[0]).reduce((a, o) => a + o.capital, 0))}</td></tr>`).join("")}</tbody></table></div>
        <div class="row"><button class="btn p sm" id="rpOpp">${ic("down")}گزارش فرصت‌ها</button><button class="btn s sm" id="rpDeal">${ic("down")}گزارش معاملات</button><button class="btn s sm" id="rpAll">${ic("down")}خروجی کامل JSON</button></div>`;
      $("#rpOpp").onclick = () => csv([["کد", "عنوان", "دسته", "مرحله", "ارزش", "سرمایه موردنیاز", "امتیاز ارزیابی"], ...d.opportunities.map(o => [o.id, o.title, catName(o.cat), stageName(D.STAGES, o.stage), o.value, o.capital, o.evaluation.score])], "opportunities-report.csv");
      $("#rpDeal").onclick = () => csv([["کد", "پرونده", "سرمایه‌گذار", "مرحله", "مبلغ", "احتمال"], ...d.deals.map(x => [x.id, (opp(x.opp) || {}).title, (inv(x.investor) || {}).name, stageName(D.DEAL_STAGES, x.stage), x.value, x.prob])], "deals-report.csv");
      $("#rpAll").onclick = () => download("avand-dataset.json", JSON.stringify(d, null, 2));
    }
    reveal();
  };
  $("#tabs").onclick = e => { const b = e.target.closest("[data-t]"); if (b) { tab = b.dataset.t; location.hash = b.dataset.t; render(); } };
  document.addEventListener("click", e => {
    const ac = e.target.closest("[data-acc]"); if (ac) { const [id, st] = ac.dataset.acc.split("|"); repo.patch("access", id, { status: st }); toast(st === "approved" ? "دسترسی تأیید شد" : "درخواست رد شد", st === "approved" ? "ok" : "warn"); render(); return; }
    const dc = e.target.closest("[data-doc]"); if (dc) { const [oid, did] = dc.dataset.doc.split("|"); const o = opp(oid); const x = o.documents.find(z => z.id === did); if (x) x.status = "verified"; save(); toast("سند تأیید شد"); render(); return; }
    const sg = e.target.closest("[data-sign]"); if (sg) { repo.patch("contracts", sg.dataset.sign, { status: "signed", date: today() }); toast("امضای قرارداد ثبت شد"); render(); return; }
    const iv2 = e.target.closest("[data-iv]"); if (iv2) { const i = inv(iv2.dataset.iv);
      drawer(i.name, i.id + " · " + i.type, "brief", `${kv([["شرکت", i.company], ["دامنهٔ سرمایه", `${fa(i.ticket[0])} تا ${fa(i.ticket[1])} میلیارد`], ["بخش‌ها", i.sectors.map(catName).join("، ")], ["مناطق", i.regions.join("، ")], ["ریسک", riskTag(i.risk)[1]], ["افق", i.horizon], ["تماس", i.phone], ["ایمیل", i.email], ["NDA", i.nda], ["احراز", i.verified ? "تأییدشده" : "در صف"]])}<div class="note mt">${esc(i.note)}</div>
        <span class="dsec">معاملات</span>${db().deals.filter(x => x.investor === i.id).map(x => `<div class="card"><b class="sm">${esc((opp(x.opp) || {}).title || "")}</b><div class="row mt"><span class="tag">${stageName(D.DEAL_STAGES, x.stage)}</span><span class="tag brass">${B(x.value)}</span></div></div>`).join("") || '<div class="note">معامله‌ای ثبت نشده.</div>'}`,
        `<button class="btn s" data-close>بستن</button>${i.nda !== "signed" ? `<button class="btn b" data-nda="${i.id}">ثبت امضای NDA</button>` : ""}${!i.verified ? `<button class="btn p" data-verify="${i.id}">تأیید احراز هویت</button>` : ""}`); return; }
    const nd = e.target.closest("[data-nda]"); if (nd) { repo.patch("investors", nd.dataset.nda, { nda: "signed" }); closeDrawer(); toast("NDA ثبت شد"); render(); return; }
    const vf = e.target.closest("[data-verify]"); if (vf) { repo.patch("investors", vf.dataset.verify, { verified: true }); closeDrawer(); toast("احراز هویت تأیید شد"); render(); return; }
    const ct = e.target.closest("[data-contact]"); if (ct) { const acts = db().activities.filter(a => a.contact === ct.dataset.contact);
      drawer("سوابق ارتباط", ct.dataset.contact, "msg", acts.length ? `<div class="doclist">${acts.map(a => `<div class="docrow"><div><div class="nm">${esc(a.type)}</div><div class="mt">${esc(a.date)} · ${esc(a.by)}</div><div class="sm mt">${esc(a.summary)}</div></div></div>`).join("")}</div>` : empty("msg", "سابقه‌ای نیست", "اولین فعالیت را ثبت کنید.", ""), `<button class="btn s" data-close>بستن</button>`); return; }
    const do2 = e.target.closest("[data-dealopen]"); if (do2) { const x = repo.find("deals", do2.dataset.dealopen);
      drawer((opp(x.opp) || {}).title || x.opp, x.id + " · " + stageName(D.DEAL_STAGES, x.stage), "folder",
        `${kv([["سرمایه‌گذار", (inv(x.investor) || {}).name], ["مبلغ", B(x.value)], ["احتمال", fa(x.prob) + "٪"], ["آخرین به‌روزرسانی", x.updated]])}<div class="note mt">${esc(x.note)}</div>
        ${field("dlNote", "یادداشت معامله", `<textarea class="ta" id="dlNote">${esc(x.note)}</textarea>`)}${field("dlProb", "احتمال (٪)", `<input class="inp" id="dlProb" inputmode="numeric" value="${x.prob}">`)}`,
        `<button class="btn s" data-close>بستن</button><button class="btn p" id="dlSave">ذخیره</button>`);
      $("#dlSave").onclick = () => { repo.patch("deals", x.id, { note: val("dlNote"), prob: num(val("dlProb")), updated: today() }); closeDrawer(); render(); toast("معامله به‌روزرسانی شد"); }; }
  });
  const h = location.hash.replace("#", ""); if (["overview", "deals", "investors", "crm", "contracts", "cases", "queue", "reports"].includes(h)) tab = h;
  render(); on("av:change", () => { if (!A.ctx()) render(); });
}
/* ================= ABOUT / CONTACT ================= */
if (page === "about") {
  $("#gov").innerHTML = [["تعیین استراتژی کلان", "اولویت‌بندی بازوها و تخصیص منابع"], ["مدیریت مالی و سرمایه‌گذاری", "کمیتهٔ سرمایه‌گذاری و کنترل ریسک"], ["مدیریت قراردادها و امور حقوقی", "چارچوب قراردادها، محرمانگی و داوری"], ["نظارت بر عملکرد بازوها", "گزارش‌های دوره‌ای و شاخص‌های عملکرد"], ["توسعهٔ ارتباطات و جذب شریک", "شبکهٔ سرمایه‌گذاران و مالکان"], ["برنامه‌ریزی توسعه", "نقشهٔ راه مرحله‌ای و توسعهٔ جغرافیایی"]].map((g, i) => `<div class="card" data-r style="--d:${i * .04}s"><span class="ico brass">${ic("shield")}</span><h3 style="margin-top:12px">${g[0]}</h3><p class="sm muted">${g[1]}</p></div>`).join("");
  $("#evalSteps").innerHTML = [["دریافت اطلاعات و محرمانگی", "امضای NDA و دریافت اطلاعات پایه"], ["بررسی اسناد مالی و حقوقی", "صورت‌های مالی، اسناد مالکیت و تعهدات"], ["بازدید فنی و عملیاتی", "تجهیزات، ظرفیت فعال و نیروی انسانی"], ["تحلیل بازار و ریسک", "ارزش‌گذاری، عارضه‌یابی و راهکار"], ["تهیهٔ پروندهٔ سرمایه‌گذاری", "پروندهٔ دیجیتال با تفکیک عمومی/محرمانه"], ["عرضه و اتصال به سرمایه‌گذار", "معرفی به طرف متناسب و تسهیل معامله"]].map((s, i) => `<div class="stp ${i < 4 ? "done" : i === 4 ? "now" : ""}"><i>${fa(i + 1)}</i><b>${s[0]}</b><small>${s[1]}</small></div>`).join("");
  $("#revTable").innerHTML = [["بازار دارایی‌ها", "کارمزد معاملهٔ موفق · حق‌الزحمهٔ ارزیابی · هزینهٔ پرونده · سهم مشارکت · سود سرمایه‌گذاری مستقیم"], ["احیا و مدیریت", "حق‌الزحمهٔ عارضه‌یابی · قرارداد مدیریت · سهم از سود · مشارکت در مالکیت · افزایش ارزش دارایی"], ["توسعه بازار", "قرارداد بازاریابی · کارمزد فروش · سهم از فروش ایجادشده · قرارداد صادرات · خدمات تخصصی"], ["بازوی خدمات (چاره)", "کمیسیون ارائه‌دهندگان · درآمد خدمات اختصاصی در فازهای بعدی"]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
  $("#ctForm").onsubmit = e => { e.preventDefault(); let ok = true;
    ok = setErr("ctName", val("ctName").length < 3) && ok; ok = setErr("ctPhone", !okPhone(val("ctPhone"))) && ok; ok = setErr("ctMsg", val("ctMsg").length < 10) && ok;
    if (val("ctMail") && !okMail(val("ctMail"))) { setErr("ctMail", true); ok = false; }
    if (!ok) { toast("خطاهای فرم را برطرف کنید", "bad"); return; }
    const r = addRequest(val("ctKind"), "—", val("ctName"), `${val("ctPhone")} · ${val("ctMail")} · ${val("ctMsg")}`);
    e.target.reset(); $("#ctDone").hidden = false; $("#ctCode").textContent = r.id; toast("درخواست ثبت شد"); };
  const renderReq = () => { const list = db().requests.slice(0, 8);
    $("#reqList").innerHTML = list.length ? `<div class="tw"><table class="tbl"><thead><tr><th>کد پیگیری</th><th>نوع</th><th>تاریخ</th><th>وضعیت</th></tr></thead><tbody>${list.map(r => `<tr><td class="n">${r.id}</td><td>${esc(r.kind)}</td><td class="n">${esc(r.date)}</td><td><span class="tag ${r.status === "accepted" ? "ok" : r.status === "rejected" ? "risk" : "warn"}">${r.status === "accepted" ? "پذیرفته" : r.status === "rejected" ? "رد" : r.status === "reviewing" ? "در بررسی" : "جدید"}</span></td></tr>`).join("")}</tbody></table></div>` : empty("file", "درخواستی ثبت نشده", "از فرم بالا استفاده کنید.", ""); };
  renderReq(); on("av:change", renderReq); reveal();
}
})();