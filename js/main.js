/* וילה כליל הטבע, כליל | אתר לדוגמה
   הטקסטים והתמונות מהמודעה ב-Weekend */

const photo = (k) => `img/photos/${k}.webp`;
const thumb = (k) => `img/thumbs/${k}.webp`;

// ---------- הגדרות ----------
const BIZ = {
  key: "villa-clil-hateva",
  phone: "054-549-7353",   // המספר בכפתור הוואטסאפ של המודעה
  wa: "972545497353",
  name: "וילה כליל הטבע",
  place: "וילה כליל הטבע, כליל",   // כשיש מיקום מדויק: להוסיף lat ו-lng
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const PHOTOS = {
  "pool": [1600, 847, "הבריכה והצל הכחול"],
  "pool-2": [1600, 847, "הבריכה הפרטית"],
  "pool-eve": [1600, 847, "הבריכה לקראת ערב"],
  "dusk": [1600, 847, "הבריכה בשקיעה"],
  "night": [1600, 847, "הבריכה בלילה"],
  "sky": [1600, 847, "הבית והבריכה מלמעלה"],
  "hill": [1600, 847, "הווילה בין העצים"],
  "kitchen": [1600, 847, "המטבח"],
  "kitchen-2": [1600, 847, "המדפים והווילון במטבח"],
  "living": [1600, 847, "הסלון"],
  "living-2": [1600, 847, "הסלון ופינת הישיבה"],
  "lounge": [1600, 847, "פינת ישיבה נוספת"],
  "dining": [1600, 847, "פינת האוכל"],
  "fruit": [1600, 847, "שולחן האוכל מקרוב"],
  "pans": [1600, 847, "סירים במטבח"],
  "flowers": [1600, 847, "פרחים בסלון"],
  "lamp": [1600, 847, "ספרים ומנורת לילה"],
  "porch": [1600, 847, "המרפסת המקורה"],
  "porch-2": [1600, 847, "שולחנות במרפסת"],
  "yard": [1600, 847, "החצר לקראת ערב"],
  "garden": [1600, 847, "פינת ישיבה מתחת לעץ"],
  "house": [1600, 847, "הבית מהחצר"],
  "door": [1600, 847, "דלת הכניסה"],
  "pingpong": [1600, 847, "שולחן הפינג פונג"],
  "bats": [1600, 847, "מחבטים וכדורים"],
  "fire": [1600, 847, "אש בקמין"],
  "pomegranate": [1600, 847, "רימון בחצר"],
  "room": [1600, 847, "חדר שינה עם ספה"],
  "room-2": [1600, 847, "חדר שינה עם מדפי ספרים"],
  "room-3": [1600, 847, "חדר שינה ירוק"],
  "room-4": [1600, 847, "חדר שינה רחב"],
  "room-5": [1600, 847, "חדר שינה וספרים"],
  "room-6": [1600, 847, "חדר שינה כתום"],
  "bunks": [1600, 847, "מיטות קומתיים"],
  "bath": [1600, 847, "חדר רחצה עם כיור מצויר"],
  "bath-2": [1600, 847, "חדר רחצה עם מקלחת"],
  "bath-3": [1600, 847, "חדר רחצה"],
};

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["sky", "out"], ["kitchen", "in"], ["porch", "out"], ["bath", "rooms"], ["pool", "pool"],
  ["dining", "in"], ["room", "rooms"], ["garden", "out"], ["living", "in"], ["pool-2", "pool"],
  ["pingpong", "out"], ["room-3", "rooms"], ["door", "out"], ["kitchen-2", "in"], ["dusk", "pool"],
  ["room-2", "rooms"], ["lounge", "in"], ["house", "out"], ["fire", "in"], ["room-6", "rooms"],
  ["hill", "out"], ["bats", "out"], ["bunks", "rooms"], ["fruit", "in"], ["yard", "out"],
  ["room-5", "rooms"], ["pool-eve", "pool"], ["bath-3", "rooms"], ["pomegranate", "out"], ["living-2", "in"],
  ["porch-2", "out"], ["room-4", "rooms"], ["pans", "in"], ["night", "pool"], ["bath-2", "rooms"],
  ["lamp", "in"], ["flowers", "in"],
];
const GAL_TABS = [["all", "הכל"], ["pool", "בריכה"], ["out", "החצר"], ["in", "בתוך הבית"], ["rooms", "חדרים"]];
const REVIEWS = [
  [
    "טלי ברנר",
    "אוקטובר 2025",
    "שקט ושלווה באוירה כפרית ורגועה"
  ],
  [
    "סמדר ליבל",
    "אוגוסט 2025",
    "הבית מקסים ומרווח. מצוייד היטב ונוח. הבריכה נהדרת. הנוף יפה והישוב נעים."
  ],
  [
    "טלי גור",
    "יוני 2025",
    "הכל היה מושלם, החל מהקשר עם המארחים עוד בשלב ההזמנה ועד לאירוח."
  ],
  [
    "אלונה שניידמן",
    "יולי 2024",
    "מקום מקסים מבודד, מלא צמחייה וירוק בעיניים, אווירה קסומה"
  ]
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
const WHERE = BIZ.lat ? `${BIZ.lat},${BIZ.lng}` : encodeURIComponent(BIZ.place);
$("#waze").href = `https://waze.com/ul?${BIZ.lat ? "ll" : "q"}=${WHERE}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${WHERE}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => { z = 1; imgs.forEach((im, i) => { im.style.zIndex = i === cur ? 1 : 0; im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); }); };
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- a frame with photos that change ----------
const frame = (box, onShow, enter = (im) => im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" })) => {
  let list = [], at = 0, z = 0;
  const show = async (n) => {
    const me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    onShow(c, at, list.length);
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await enter(im, box).finished;
    old.forEach((o) => o.remove());
  };
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(list, at, zoom);
  });
  let x0 = null, y0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) show(at + (dx > 0 ? 1 : -1)); });
  return (l) => { list = l; const s = $(".steps", box); if (s) s.hidden = l.length < 2; show(0); };
};
const near = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: "700px" }).observe(el);

$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- reviews ----------
if ($(".revs")) $(".revs").innerHTML = REVIEWS.map(([n, d, t]) => `<blockquote><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></blockquote>`).join("");

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 10, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b>, בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b>, עזיבה: <b>${heDate(cout)}</b>, ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("villa")) lines.push("וילה: " + f.get("villa"));
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = BIZ.key + "-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));


// ---------- the bar gets a line under it after the opening ----------
new IntersectionObserver(([e]) => $(".head").classList.toggle("solid", !e.isIntersecting), { rootMargin: "-110px 0px 0px" }).observe($(".hero"));

// runs once the part is near, and then again with every scroll
const follow = (el, fn) => near(el, () => { let due = 0; const go = () => { due = due || requestAnimationFrame(() => { due = 0; fn(); }); }; addEventListener("scroll", go, { passive: true }); addEventListener("resize", go); fn(); });

// ---------- the checked curtain: drag it aside, another photo waits behind it ----------
(() => {
  const box = $(".win"), cv = $("canvas", box), img = $("img", box), say = $(".say", box), c = cv.getContext("2d");
  const pics = box.dataset.pics.split(","), CELL = 30, PLEATS = 9, N = 126, MIN = 0.17;
  const tex = document.createElement("canvas"), t = tex.getContext("2d");
  let W = 0, H = 0, R = 1, w = 1, goal = 0.84, vw = 0, lean = 0, vl = 0, i = 0, opened = false, busy = false, run = false, last = 0, drag = null, touched = false;
  const cap = (k) => (PHOTOS[k] || [])[2] || "";
  const size = () => {
    const r = cv.getBoundingClientRect(); if (!r.width) return; R = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * R; cv.height = H * R;
    // the cloth itself: one and a half widths of checked fabric
    const L = Math.ceil((W * 1.35) / (CELL * 2)) * CELL * 2; tex.width = L; tex.height = Math.ceil(H); t.fillStyle = "#fff"; t.fillRect(0, 0, L, H); t.fillStyle = "rgba(28,104,102,.62)";
    for (let x = 0; x < L; x += CELL * 2) t.fillRect(x, 0, CELL, H); for (let y = 0; y < H; y += CELL * 2) t.fillRect(0, y, L, CELL);
    draw();
  };
  const draw = () => {
    c.setTransform(R, 0, 0, R, 0, 0); c.clearRect(0, 0, W, H);
    const ph = (u) => u * PLEATS * 2 * Math.PI + Math.sin(u * 17) * 0.9, cw = w * W, fold = 0.35 + (1 - w) * 0.65, amp = (cw / PLEATS) * 0.12 * fold, x = (u) => W - u * cw + Math.sin(ph(u)) * amp, top = 14;
    c.save(); c.transform(1, 0, lean, 1, 0, 0);
    const sh = c.createLinearGradient(x(1) - 26, 0, x(1) + 4, 0); sh.addColorStop(0, "rgba(8,34,34,0)"); sh.addColorStop(1, "rgba(8,34,34,.4)"); c.fillStyle = sh; c.fillRect(x(1) - 26, top, 31, H - top - 10);
    for (let k = 0; k < N; k++) {
      const u = k / N, a = x(u), b = x((k + 1) / N), left = Math.min(a, b), d = Math.abs(a - b) + 0.8, f = Math.cos(ph(u)), hem = H - 6 + f * 3 * fold;
      c.drawImage(tex, u * tex.width, 0, tex.width / N, tex.height, left, top, d, hem - top);
      c.fillStyle = f > 0 ? "rgba(8,44,43," + (f * (0.24 + fold * 0.34)).toFixed(3) + ")" : "rgba(255,255,255," + (-f * 0.22 * fold).toFixed(3) + ")"; c.fillRect(left, top, d, hem - top);
    }
    c.restore();
    // the rod and its rings
    c.fillStyle = "#6b4a2c"; c.fillRect(0, 9, W, 9); c.fillStyle = "rgba(255,255,255,.28)"; c.fillRect(0, 10, W, 2);
    c.strokeStyle = "#d9a23a"; c.lineWidth = 3.5; for (let k = 0; k <= PLEATS; k++) { c.beginPath(); c.ellipse(W - ((k + 0.25) / (PLEATS + 0.5)) * cw, 14, 5, 10, 0, 0, 7); c.stroke(); }
  };
  const note = () => {
    const open = w < 0.4; box.dataset.w = w.toFixed(2);
    if (open && !opened) { opened = true; say.textContent = cap(pics[i]); box.setAttribute("aria-pressed", "true"); }
    // closed again: put the next photo behind the cloth while nobody can see
    if (opened && w > 0.985) { opened = false; say.textContent = ""; box.setAttribute("aria-pressed", "false"); i = (i + 1) % pics.length; img.src = "img/photos/" + pics[i] + ".webp"; box.dataset.pic = pics[i]; new Image().src = "img/photos/" + pics[(i + 1) % pics.length] + ".webp"; }
  };
  const loop = (now) => {
    if (!run) return; const dt = Math.min(0.06, last ? (now - last) / 1000 : 0.016); last = now; const was = w;
    for (let k = 0; k < 8; k++) { const h = dt / 8; if (drag) { w += (goal - w) * Math.min(1, h * 26); } else { vw += ((goal - w) * 46 - vw * 11.5) * h; w += vw * h; if (w > 1) { w = 1; vw = 0; } } }
    const speed = (w - was) / dt; for (let k = 0; k < 8; k++) { const h = dt / 8; vl += ((-speed * 0.055 - lean) * 70 - vl * 5.5) * h; lean += vl * h; } lean = Math.max(-0.16, Math.min(0.16, lean));
    draw(); note(); if (!drag && Math.abs(goal - w) < 0.0008 && Math.abs(vw) < 0.002 && Math.abs(lean) < 0.0006) { w = goal; lean = 0; draw(); note(); run = false; return; }
    requestAnimationFrame(loop);
  };
  const go = () => { if (reduce) { w = goal; lean = 0; draw(); note(); return; } if (!run) { run = true; last = 0; requestAnimationFrame(loop); } };
  const flip = () => { goal = goal < 0.5 ? 1 : MIN; go(); };
  box.addEventListener("pointerdown", (e) => { if (e.button) return; drag = { x: e.clientX, g: w, far: 0 }; touched = true; box.setPointerCapture(e.pointerId); });
  box.addEventListener("pointermove", (e) => { if (!drag) return; const d = e.clientX - drag.x; drag.far = Math.max(drag.far, Math.abs(d)); if (drag.far > 6) { goal = Math.max(MIN, Math.min(1, drag.g - d / W)); go(); } });
  const drop = (e) => { if (!drag) return; const far = drag.far, from = drag.g; drag = null; vw = 0; if (e.type === "pointerup" && far <= 6) { goal = from > 0.99 || from > 0.5 ? 1 : MIN; flip(); return; } if (far > 6) { goal = goal < from ? (goal < 0.62 ? MIN : goal) : goal > 0.42 ? 1 : goal; go(); } };
  box.addEventListener("pointerup", drop); box.addEventListener("pointercancel", drop);
  box.addEventListener("click", (e) => { if (e.detail === 0) flip(); });       // keyboard and screen readers
  new ResizeObserver(size).observe(cv); w = reduce ? goal : 1; size();
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); if (!touched) go(); } }, { threshold: 0.5 }).observe(box);
})();
