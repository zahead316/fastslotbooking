/* ===================== Yahan badlo ===================== */
const WHATSAPP_NUMBER = "919417428447";

// Aapke price, har vyakti, B1/B2 ke liye. Yahan badalne par poori site par badal jaate hain.
const PRICE = {
  application: 6999,    // Application help
  both: 19999,          // Complete help
  appointment: 12999,   // Appointment only
  start: 499            // Application help shuru karne ke liye
};

// US Government ki visa fee, dollar mein, har vyakti.
const US_FEE = { normal: 185, work: 205 };

const GOOGLE_TAG_ID = "G-WS0V0LT6TP";
const GOOGLE_CONVERSION = "";   // example: "AW-1234567890/AbCdEfGh"

// Apni photo lagane ke liye: photo ko index.html ke saath upload karo aur naam yahan likho.
const OWNER_PHOTO = "";         // example: "owner.jpg"
/* ======================================================= */


const $$ = (s, from = document) => [...from.querySelectorAll(s)];
const $ = (s, from = document) => from.querySelector(s);
const rupees = n => "\u20B9" + n.toLocaleString("en-IN");
const waLink = text => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);

// Prices and fees written on the page follow the numbers above
$$("[data-price]").forEach(el => { el.textContent = rupees(PRICE[el.dataset.price] * (el.dataset.times || 1)); });
$$("[data-fee]").forEach(el => { el.textContent = "$" + US_FEE[el.dataset.fee]; });

// WhatsApp links with a ready message
$$("a[data-wa]").forEach(a => { a.href = waLink(a.dataset.wa); });

// Owner's photo
if (OWNER_PHOTO) $$("[data-owner]").forEach(box => {
  const img = new Image();
  img.src = OWNER_PHOTO;
  img.alt = "Md Zahead Qamar, owner of Fast Slot Booking";
  img.className = "photo";
  box.replaceChildren(img);
  box.hidden = false;
});


/* ---------- Menu on small screens ---------- */
const menu = $(".menu"), nav = $("#nav");
if (menu) {
  const open = on => { nav.classList.toggle("open", on); menu.setAttribute("aria-expanded", on); };
  menu.addEventListener("click", () => open(!nav.classList.contains("open")));
  nav.addEventListener("click", () => open(false));
  document.addEventListener("click", e => { if (!e.target.closest(".head")) open(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) { open(false); menu.focus(); }
  });
}


/* ---------- Enquiry: price, message and WhatsApp link ---------- */
const PACKS = {
  both: { name: "Complete help", cost: PRICE.both },
  application: { name: "Application help", cost: PRICE.application },
  appointment: { name: "Appointment only", cost: PRICE.appointment }
};
const WORK_VISAS = ["H-1B", "H-4", "L-1/L-2", "R-1/R-2"];
const pick = { pack: "both", visa: "B1/B2", city: "Any of the five", people: 1, name: "", when: "" };

const show = (key, text) => $$(`[data-show="${key}"]`).forEach(el => { if (el.textContent !== text) el.textContent = text; });

function draw() {
  const pack = PACKS[pick.pack], priced = pick.visa === "B1/B2", form = pick.pack === "application";

  // keep every control on the page in step
  $$("[data-set]").forEach(el => {
    const v = pick[el.dataset.set];
    if (el.type === "radio") el.checked = el.value === v;
    else if (el.value !== v) el.value = v;
  });
  $$(".pick [data-price]").forEach(el => { el.style.visibility = priced ? "" : "hidden"; });
  $$(".less").forEach(b => { b.disabled = pick.people <= 1; });
  $$(".more").forEach(b => { b.disabled = pick.people >= 20; });

  show("line", priced ? "From " + rupees(pack.cost) + " per person." : "We confirm this price on WhatsApp.");
  show("terms", form ? rupees(PRICE.start) + " to start, balance after you approve the form." : "You pay \u20B90 today.");
  show("service", priced ? rupees(pack.cost * pick.people) : "On WhatsApp");
  show("fee", pick.visa === "Other" ? "Depends on visa" : "$" + (WORK_VISAS.includes(pick.visa) ? US_FEE.work : US_FEE.normal) * pick.people);
  show("later", form ? rupees(PRICE.start * pick.people) + " to start, once you agree the price" : "Our fee is due after confirmation");
  show("people", String(pick.people));

  const name = pick.name.trim(), when = pick.when.trim();
  const text = "Hello Fast Slot Booking, I have an enquiry.\n"
    + (name ? "\nName: " + name : "")
    + "\nHelp needed: " + pack.name
    + "\nVisa: " + pick.visa
    + "\nCity: " + pick.city
    + (when ? "\nTravel plan: " + when : "")
    + "\nPeople: " + pick.people;
  show("message", text);
  $$("a[data-send]").forEach(a => { a.href = waLink(text); });
}

if ($("[data-set]")) {
  document.addEventListener("input", e => {
    const key = e.target.dataset && e.target.dataset.set;
    if (key) { pick[key] = e.target.value; draw(); }
  });
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-pack],[data-city],.less,.more");
    if (!el) return;
    if (el.dataset.pack) pick.pack = el.dataset.pack;
    if (el.dataset.city) pick.city = el.dataset.city;
    if (el.matches(".less")) pick.people = Math.max(1, pick.people - 1);
    if (el.matches(".more")) pick.people = Math.min(20, pick.people + 1);
    draw();
  });
  // contact.html#application, #both and #appointment open the form with that package chosen
  const wanted = location.hash.slice(1);
  if (PACKS.hasOwnProperty(wanted)) {
    pick.pack = wanted;
    addEventListener("load", () => $("#enquiry").scrollIntoView());
  }
  draw();
}


/* ---------- Phone: the bottom buttons step aside while the form is on screen ---------- */
const bar = $(".bar"), forms = $$(".finder,.form");
if (bar && forms.length && "IntersectionObserver" in window) {
  const seen = new Set();
  const watch = new IntersectionObserver(list => {
    list.forEach(x => x.isIntersecting ? seen.add(x.target) : seen.delete(x.target));
    bar.classList.toggle("away", seen.size > 0);
  });
  forms.forEach(f => watch.observe(f));
}


/* ---------- Home: the scene follows the pointer a little ---------- */
const hero = $(".hero");
if (hero && matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
  const stage = $(".stage", hero);
  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect();
    stage.style.setProperty("--x", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    stage.style.setProperty("--y", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
  });
}


/* ---------- Guide: interview practice ---------- */
const asked = $(".asked");
if (asked) {
  const cards = $$("li", asked), tip = $(".tipbtn", asked), next = $(".nextbtn", asked), back = $(".backbtn", asked);
  let at = 0;
  const go = to => {
    at = (to + cards.length) % cards.length;
    cards.forEach((c, i) => { c.classList.toggle("now", i === at); c.classList.remove("shown"); });
    $("small", asked).textContent = `Question ${at + 1} of ${cards.length}`;
    cards[at].append(tip);
  };
  tip.addEventListener("click", () => { cards[at].classList.add("shown"); next.focus({ preventScroll: true }); });
  next.addEventListener("click", () => go(at + 1));
  back.addEventListener("click", () => go(at - 1));
  go(0);
}


/* ---------- Guide: renewal check ---------- */
const renew = $("#renewal");
if (renew) {
  const boxes = $$("input", renew), out = $(".result", renew);
  const check = () => {
    const n = boxes.filter(b => b.checked).length, all = n === boxes.length;
    out.classList.toggle("ok", all);
    out.textContent = all
      ? "You may be able to renew without an interview. Message us and we will go through the official conditions with you."
      : n ? `${n} of ${boxes.length} ticked. If any one is not true for you, plan for an interview.`
          : "Tick all that apply. All four are needed.";
  };
  boxes.forEach(b => b.addEventListener("change", check));
  check();
}


/* ---------- Google tag, only on the live website ---------- */
if (GOOGLE_TAG_ID && /(^|\.)fastslotbooking\.in$/.test(location.hostname)) {
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GOOGLE_TAG_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", GOOGLE_TAG_ID);
  document.addEventListener("click", e => {
    if (GOOGLE_CONVERSION && e.target.closest('a[href*="wa.me"]')) gtag("event", "conversion", { send_to: GOOGLE_CONVERSION });
  });
}
