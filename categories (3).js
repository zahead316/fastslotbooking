/* Services page par visa category boxes + har box me WhatsApp button */
(function () {
  if (!/services/.test(location.pathname)) return;
  var hero = document.querySelector(".phero");
  var target = document.getElementById("fee");
  if (!hero && !target) return;

  var NUM = (typeof WHATSAPP_NUMBER !== "undefined" && WHATSAPP_NUMBER) ? WHATSAPP_NUMBER : "919417428447";
  var ITEMS = [
    {t: "Business / Tourist visa", code: "B1 / B2", fee: "$185 USD",
     d: "For people who want to enter the United States temporarily for business (B-1), tourism (B-2), or both."},
    {t: "Student visa", code: "F1 / F2", fee: "$185 USD",
     d: "F1 is for students. F2 is for their dependents."},
    {t: "Vocational student visa", code: "M1 / M2", fee: "$185 USD",
     d: "M1 is for vocational students. M2 is for their dependents."},
    {t: "Exchange visitor visa", code: "J1 / J2", fee: "$185 USD",
     d: "J1 is for exchange visitor programs. J2 is for their dependents."},
    {t: "Work visa", code: "H-1B", fee: "$205 USD",
     d: "For temporary employment. The employer must first file a petition with USCIS."},
    {t: "Work visa dependents", code: "H4", fee: "$205 USD",
     d: "For dependents (spouse and children) of H-1B visa holders."},
    {t: "Other category", code: "Other", fee: "",
     d: "Need a different visa category? Message us and tell us which one."}
  ];

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  var cards = ITEMS.map(function (it, i) {
    var cat = it.code + " (" + it.t + ")";
    var msg = "Hello, can I get more info about this.\n\nVisa category: " + cat;
    var href = "https://wa.me/" + NUM + "?text=" + encodeURIComponent(msg);
    return '<div class="card"><h3>' + esc(it.t) + '</h3>' +
      '<p class="vt">Visa type: ' + esc(it.code) + '</p>' +
      (it.fee ? '<span class="fee">Official fee: ' + esc(it.fee) + '</span>' : '') +
      '<p>' + esc(it.d) + '</p>' +
      '<a class="btn btn-wa" style="margin-top:14px" target="_blank" rel="noopener" data-cat="' + esc(cat) + '" href="' + href + '">Enquire on WhatsApp</a></div>';
  }).join("");

  var sec = document.createElement("section");
  sec.innerHTML = '<div class="wrap"><h2>Choose your visa category</h2>' +
    '<p class="sub">Tap the button on your category to message us on WhatsApp. We will ask about your enquiry.</p>' +
    '<div class="grid">' + cards + '</div>' +
    '<p class="note">Official fees are charged by the US Government and can change. Our service fee is separate.</p></div>';

  /* Hero ke turant baad (sabse upar). Hero na mile toh purani jagah (fee se pehle). */
  if (hero) {
    hero.parentNode.insertBefore(sec, hero.nextSibling);
  } else {
    target.parentNode.insertBefore(sec, target);
  }

  /* "What we do" section ko category ki purani jagah (fee se pehle) le jao */
  if (hero && target) {
    var secs = document.querySelectorAll("main section");
    for (var k = 0; k < secs.length; k++) {
      var h = secs[k].querySelector("h2");
      if (h && /^\s*What we do\s*$/i.test(h.textContent)) {
        target.parentNode.insertBefore(secs[k], target);
        break;
      }
    }
  }

  sec.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[data-cat]") : null;
    if (!a) return;
    try {
      if (window.fbq) fbq("track", "Lead", {content_name: a.getAttribute("data-cat")});
      if (window.gtag && typeof GOOGLE_CONVERSION !== "undefined" && GOOGLE_CONVERSION) gtag("event", "conversion", {send_to: GOOGLE_CONVERSION});
    } catch (err) {}
  });
})();
