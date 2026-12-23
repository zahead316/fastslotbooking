/* ===================== Settings you can change ===================== */
const WHATSAPP_NUMBER = "919417428447";

// Your prices in rupees, per applicant, for B1/B2. A change here updates every page.
const PRICE = {
  application: 6999,    // Application Service
  both: 19999,          // Complete Service
  appointment: 12999,   // Appointment Service
  start: 499            // amount payable to begin the Application Service
};

// US Government visa fees in dollars, per applicant.
const US_FEE = { normal: 185, work: 205 };

const GOOGLE_TAG_ID = "G-WS0V0LT6TP";
const GOOGLE_CONVERSION = "";   // example: "AW-1234567890/AbCdEfGh"

// To show your photo: upload it together with index.html and write its file name here.
const OWNER_PHOTO = "";         // example: "owner.jpg"
/* =================================================================== */


const $$ = (s, from = document) => [...from.querySelectorAll(s)];
const $ = (s, from = document) => from.querySelector(s);
const rupees = n => "\u20B9" + n.toLocaleString("en-IN");
const waLink = text => "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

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
  both: { name: "Complete Service", cost: PRICE.both },
  application: { name: "Application Service", cost: PRICE.application },
  appointment: { name: "Appointment Service", cost: PRICE.appointment }
};
const WORK_VISAS = ["H-1B", "H-4", "L-1/L-2", "R-1/R-2"];
const WORLDS = { Delhi: "delhi", Mumbai: "mumbai", Chennai: "chennai", Kolkata: "kolkata", Hyderabad: "hyderabad" };
const pick = { pack: "both", visa: "B1/B2", city: $(".hero") ? "Delhi" : "Any of the five", people: 1, name: "", when: "" };
let showCity = () => {};        // the swipe screen puts its own function here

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

  show("line", priced ? "From " + rupees(pack.cost) + " per applicant" : "Price confirmed on WhatsApp");
  show("terms", form ? rupees(PRICE.start) + " to begin, balance after you approve the form" : "No advance payment required");
  show("service", priced ? rupees(pack.cost * pick.people) : "On request");
  show("for", "for " + pick.people + (pick.people > 1 ? " applicants" : " applicant"));
  show("fee", pick.visa === "Other" ? "Depends on category" : "$" + (WORK_VISAS.includes(pick.visa) ? US_FEE.work : US_FEE.normal) * pick.people);
  show("later", form ? rupees(PRICE.start * pick.people) + " to begin, once the price is agreed" : "Our fee is due after confirmation");
  show("people", String(pick.people));

  const name = pick.name.trim(), when = pick.when.trim();
  const text = "Hello Fast Slot Booking,\n\nI would like to enquire about your services.\n"
    + (name ? "\nName: " + name : "")
    + "\nService: " + pack.name
    + "\nVisa category: " + pick.visa
    + "\nInterview location: " + pick.city
    + (when ? "\nIntended travel: " + when : "")
    + "\nApplicants: " + pick.people
    + "\n\nPlease share the next steps.";
  show("message", text);
  $$("a[data-send]").forEach(a => { a.href = waLink(text); });

  // the enquiry takes the colour of the city
  const world = WORLDS[pick.city] || "india";
  $$("[data-tint]").forEach(el => {
    if (el.classList.contains("w-" + world)) return;
    el.classList.remove(...[...el.classList].filter(c => c.startsWith("w-")));
    el.classList.add("w-" + world);
    $$(".words b", el).forEach(b => b.classList.toggle("on", b.dataset.word === world));
    $$("[data-citypic]", el).forEach(img => { img.src = world === "india" ? "x-plane.webp" : "city-" + world + "-s.webp"; });
  });
}

if ($("[data-set]")) {
  document.addEventListener("input", e => {
    const key = e.target.dataset && e.target.dataset.set;
    if (!key) return;
    pick[key] = e.target.value;
    draw();
    if (key === "city") showCity(pick.city);
  });
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-pack],[data-city],.less,.more");
    if (!el) return;
    if (el.dataset.pack) pick.pack = el.dataset.pack;
    if (el.dataset.city) { pick.city = el.dataset.city; showCity(pick.city); }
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
}


/* ---------- Phone: the bottom buttons step aside while the form is on screen ---------- */
const bar = $(".bar"), forms = $$(".panel,.form");
if (bar && forms.length && "IntersectionObserver" in window) {
  const seen = new Set();
  const watch = new IntersectionObserver(list => {
    list.forEach(x => x.isIntersecting ? seen.add(x.target) : seen.delete(x.target));
    bar.classList.toggle("away", seen.size > 0);
  }, { rootMargin: "0px 0px -90px" });
  forms.forEach(f => watch.observe(f));
}


/* ---------- Home: swipe from city to city ----------
   pos is where we are between two cities: 0 is the first, 0.5 is half way to the next.
   Everything on the screen is placed from this one number. */
const hero = $(".hero");
if (hero) {
  const CITY = JSON.parse(hero.dataset.cityList);        // name, place, office
  const N = CITY.length;
  const worlds = $$(".worlds i", hero), words = $$(".stage .words b", hero), spots = $$(".spot", hero), dots = $$(".dot", hero);
  const letters = words.map(w => $$("span", w));
  const tiles = spots.map(s => $(".tile", s));
  const things = spots.map(s => $$(".ft", s).map(el => ({ el, z: +el.dataset.z, r: +el.dataset.r })));
  const places = $$("[data-place]", hero), office = $("[data-office]", hero), where = $(".where", hero), bg = $("meta[name=theme-color]");
  const mod = n => ((n % N) + N) % N;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const out = t => 1 - (1 - t) ** 3;
  const back = t => { const u = t - 1; return 1 + 2.2 * u * u * u + 1.2 * u * u; };

  let pos = 0, goal = 0, speed = 0, held = false, used = false, now = 0;
  let W = 1, H = 1, far = 0.42, frame = 0, last = 0, born = 0;
  let px = 0, py = 0, tx = 0, ty = 0;                    // pointer, for a little depth
  const at = { 0: 0 };                                   // which city stands at each step
  const cityAt = n => n in at ? at[n] : (at[n] = mod(at[goal] + n - goal));

  // one city, d steps away from the middle: 1 waits on the right, -1 has left on the left
  function place(i, d, age) {
    const m = Math.abs(d), t = out(clamp(age / 0.9, 0, 1));
    const fade = m > 0.45 ? clamp((0.95 - m) / 0.5, 0, 1) : 1;
    tiles[i].style.transform = `translate3d(${(d * W * 0.6 - px * 9).toFixed(1)}px,${(m * m * H * 0.05 + (1 - t) * 46 - py * 5).toFixed(1)}px,0) rotate(${(d * 10).toFixed(2)}deg) scale(${((1 - m * 0.3) * (0.92 + 0.08 * t)).toFixed(4)})`;
    tiles[i].style.opacity = fade.toFixed(3);

    const L = letters[i], n = L.length - 1;
    L.forEach((el, j) => {
      const late = j / n * 0.42;
      const p = d > 0 ? out(clamp(((1 - d) * 1.42 - late), 0, 1)) - 1 : clamp(m * 1.42 - late, 0, 1) ** 1.7;
      const up = back(clamp((age - 0.1 - j * 0.045) / 0.6, 0, 1));
      el.style.transform = `translate3d(${(-p * W * 1.06 + px * 6).toFixed(1)}px,${((1 - up) * 70).toFixed(1)}%,0)`;
      el.style.opacity = clamp(up * 1.6, 0, 1).toFixed(2);
    });

    things[i].forEach(({ el, z, r }, j) => {
      const pop = back(clamp((age - 0.25 - j * 0.07) / 0.6, 0, 1));
      el.style.transform = `translate3d(${(d * W * (far + 0.44 * z) - px * 16 * z).toFixed(1)}px,${((j % 2 ? -1 : 1) * m * H * 0.16 * z - py * 12 * z).toFixed(1)}px,0) rotate(${(d * r).toFixed(2)}deg) scale(${(pop * (1 - m * 0.25)).toFixed(4)})`;
      el.style.opacity = Math.min(clamp(pop * 2, 0, 1), clamp((1 - m) * 5, 0, 1)).toFixed(2);
    });
  }

  function paint(age) {
    const a = Math.floor(pos + 1e-4), f = clamp(pos - a, 0, 1), two = f > 0.002;
    const A = cityAt(a), B = two ? cityAt(a + 1) : -1;
    for (let i = 0; i < N; i++) {
      const on = i === A || i === B;
      worlds[i].classList.toggle("on", on);
      words[i].classList.toggle("on", on);
      spots[i].classList.toggle("on", on);
    }
    worlds[A].style.zIndex = 0;
    worlds[A].style.clipPath = "none";
    if (two) {                                           // the new colour opens from the right, with a round edge
      const cx = W * 1.12, cy = H * 0.44, R = Math.hypot(cx, Math.max(cy, H - cy)) * 1.01;
      worlds[B].style.zIndex = 1;
      worlds[B].style.clipPath = `circle(${(R * f ** 1.15).toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
      place(B, 1 - f, 9);
    }
    place(A, -f, age);

    const near = cityAt(Math.round(pos));
    if (near !== now) arrive(near);
  }

  // names, colours and the enquiry follow the city in the middle
  function arrive(i) {
    now = i;
    hero.className = hero.className.replace(/\bw-\w+/, "w-" + CITY[i][0].toLowerCase());
    places.forEach(el => { el.textContent = CITY[i][1]; });
    office.textContent = CITY[i][2];
    dots.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    if (!calm && where.animate) where.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 340, easing: "ease-out" });
    if (bg) bg.content = getComputedStyle(hero).getPropertyValue("--c").trim();
    if (used && pick.city !== CITY[i][0]) { pick.city = CITY[i][0]; draw(); }
  }

  function tick(t) {
    frame = 0;
    const dt = Math.min(0.034, last ? (t - last) / 1000 : 0.016);
    last = t;
    born = born || t;
    const age = calm ? 9 : (t - born) / 1000;
    let more = held || age < 1.6;
    if (!held) {
      if (calm) { pos = goal; speed = 0; }
      speed += ((goal - pos) * 36 - speed * 11.4) * dt;  // a soft spring
      pos += speed * dt;
      if (Math.abs(goal - pos) < 0.0006 && Math.abs(speed) < 0.004) { pos = goal; speed = 0; } else more = true;
    }
    px += (tx - px) * 0.09; py += (ty - py) * 0.09;
    if (Math.abs(tx - px) + Math.abs(ty - py) > 0.003) more = true;
    paint(age);
    if (more) wake(); else last = 0;
  }
  const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

  // go straight to a city: it comes in from the right (1) or from the left (-1)
  function go(i, dir) {
    if (i === at[goal]) return;
    let n = goal + dir;
    if (n in at && at[n] !== i && Math.abs(pos - n) < 1) n = goal - dir;
    goal = n;
    at[n] = i;
    for (const k in at) if (Math.abs(k - n) > 1) delete at[k];
    at[n - dir] = at[n - dir] === undefined ? mod(i - dir) : at[n - dir];
    load();
    wake();
  }
  const step = dir => { touched(); go(mod(cityAt(goal) + dir), dir); };
  const touched = () => { used = true; hero.classList.add("used"); };
  showCity = name => {
    const i = CITY.findIndex(c => c[0] === name);
    if (i < 0 || i === cityAt(goal)) return;
    const gap = mod(i - cityAt(goal));
    used = true;
    go(i, gap <= N / 2 ? 1 : -1);
  };

  // pictures of the other cities come after the first screen is ready: the two next to it first, then the rest
  function fetchCity(i) {
    $$("[data-srcset]", spots[i]).forEach(s => { s.srcset = s.dataset.srcset; s.removeAttribute("data-srcset"); });
    $$("img[data-src]", spots[i]).forEach(img => { img.src = img.dataset.src; img.removeAttribute("data-src"); if (img.decode) img.decode().catch(() => {}); });
  }
  const load = () => spots.forEach((s, i) => fetchCity(i));
  const later = () => {
    if (navigator.connection && navigator.connection.saveData) return;      // the visitor asked to save data
    setTimeout(() => { fetchCity(1); fetchCity(N - 1); }, 300);
    setTimeout(load, 4000);
  };
  if (document.readyState === "complete") later(); else addEventListener("load", later);

  // arrows, city buttons, keyboard
  $(".next", hero).addEventListener("click", () => step(1));
  $(".prev", hero).addEventListener("click", () => step(-1));
  dots.forEach((b, i) => b.addEventListener("click", () => {
    touched();
    const gap = mod(i - cityAt(goal));
    if (gap) go(i, gap <= N / 2 ? 1 : -1);
    else if (pick.city !== CITY[i][0]) { pick.city = CITY[i][0]; draw(); }
  }));
  $(".picker", hero).addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); step(e.key === "ArrowRight" ? 1 : -1); }
  });

  // drag with the mouse, swipe with a finger
  let id = null, x0 = 0, from = 0, base = 0, moved = false, vx = 0, xl = 0, tl = 0;
  hero.addEventListener("pointerdown", e => {
    if (e.button || !e.isPrimary || e.target.closest("a,button,select,input,label,.nav")) return;
    if (e.pointerType === "mouse" && e.target.closest(".say p,.say h1,.panel")) return;      // text can still be selected
    id = e.pointerId; x0 = xl = e.clientX; tl = e.timeStamp; vx = 0; moved = false;
  });
  addEventListener("pointermove", e => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - x0;
    if (!moved) {
      if (Math.abs(dx) < 8) return;
      moved = held = true;
      x0 = e.clientX; from = pos; base = Math.round(pos);
      touched(); load();
      hero.classList.add("held");
      try { hero.setPointerCapture(id); } catch (err) { /* the pointer is already gone */ }
      wake();
      return;
    }
    const dt = e.timeStamp - tl;
    if (dt > 0) vx = 0.7 * vx + 0.3 * (e.clientX - xl) / dt * 1000;
    xl = e.clientX; tl = e.timeStamp;
    pos = clamp(from - dx / (W * 0.62), base - 1, base + 1);
  });
  const drop = e => {
    if (e.pointerId !== id) return;
    id = null;
    if (!held) return;
    held = false;
    hero.classList.remove("held");
    speed = clamp(-vx / (W * 0.62), -6, 6);
    const n = clamp(Math.round(pos + speed * 0.16), base - 1, base + 1);
    const c = cityAt(n);
    goal = n; at[n] = c;
    for (const k in at) if (Math.abs(k - pos) > 1.01 && +k !== n) delete at[k];
    wake();
  };
  addEventListener("pointerup", drop);
  addEventListener("pointercancel", drop);
  hero.addEventListener("dragstart", e => e.preventDefault());

  // two fingers on a trackpad
  let rolled = 0, rest = 0, clear = 0;
  hero.addEventListener("wheel", e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    const t = performance.now();
    if (t < rest) { rest = Math.max(rest, t + 90); return; }
    rolled += e.deltaX;
    clearTimeout(clear);
    clear = setTimeout(() => { rolled = 0; }, 160);
    if (Math.abs(rolled) > 46) { step(Math.sign(rolled)); rolled = 0; rest = t + 520; }
  }, { passive: false });

  // a little depth when the mouse moves
  if (!calm && matchMedia("(hover:hover)").matches) hero.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    tx = (e.clientX / W - 0.5) * 2; ty = (e.clientY / H - 0.5) * 2;
    wake();
  });

  const measure = () => {
    W = hero.clientWidth; H = hero.clientHeight;
    far = W < 1100 ? 0.72 : 0.42;                        // on a phone things travel further, to leave the screen
    const s = $(".stage", hero);
    hero.style.setProperty("--gy", ((s.offsetTop + s.offsetHeight * 0.56) / H * 100).toFixed(1) + "%");
    wake();
  };
  addEventListener("resize", measure);
  measure();
  hero.classList.add("awake");
  paint(calm ? 9 : 0);

  // a small nudge shows that the screen can be swiped
  if (!calm) setTimeout(() => {
    if (used || held || document.hidden || scrollY > 200) return;
    speed = 1; wake();
  }, 3200);

  // nothing moves while the screen is out of sight
  if ("IntersectionObserver" in window) new IntersectionObserver(l => hero.classList.toggle("asleep", !l[0].isIntersecting)).observe(hero);
}
if ($("[data-set]")) draw();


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
      ? "You may be able to renew without an interview. Contact us, and we will review the official conditions with you."
      : n ? `${n} of ${boxes.length} selected. If any statement does not apply to you, please plan for an interview.`
          : "Select all that apply. All four are required.";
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
