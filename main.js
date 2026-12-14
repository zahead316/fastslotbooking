
/* ====== YAHAN APNI IDs DAALO (jab ads account ready ho) ====== */
var GOOGLE_TAG_ID = ""G-WS0V0LT6TP";            // example: "AW-1234567890"
var GOOGLE_CONVERSION = "";        // example: "AW-1234567890/AbCdEfGh"
var META_PIXEL_ID = "";            // example: "123456789012345"
var WHATSAPP_NUMBER = "919417428447";
var SERVICE_FEE = "";            // example: "Rs 2,999 per applicant"  (khali = "Contact us for the exact fee" dikhega)
var BUSINESS_NAME = "";          // example: "Fast Slot Booking, Proprietor: Your Name"
var BUSINESS_ADDRESS = "";       // example: "City, State, India"  (khali = address nahi dikhega)
var WHATSAPP_TEXT = "Hello Fast Slot Booking, I have an enquiry.\n\n1. Name: \n2. Service needed (booking / DS-160 / interview prep): \n3. Visa type: \n4. Travel date: \n5. Preferred location: \n6. Number of applicants: ";
/* ============================================================ */

(function(){
  var link = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_TEXT);
  document.querySelectorAll("[data-wa]").forEach(function(a){
    a.href = link; a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", function(){ track("whatsapp"); });
  });
  document.querySelectorAll("[data-form]").forEach(function(a){
    a.addEventListener("click", function(){ track("form"); });
  });

  if (GOOGLE_TAG_ID) {
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GOOGLE_TAG_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", GOOGLE_TAG_ID);
  }

  if (META_PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", META_PIXEL_ID); fbq("track", "PageView");
  }

  function track(kind){
    try {
      if (window.gtag && GOOGLE_CONVERSION) gtag("event", "conversion", {send_to: GOOGLE_CONVERSION});
      if (window.fbq) fbq("track", "Lead", {content_name: kind});
    } catch(e) {}
  }
})();


(function(){
  var btns=document.querySelectorAll("[data-t]");
  function set(t){document.documentElement.setAttribute("data-theme",t);btns.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-t")===t)})}
  btns.forEach(function(b){b.addEventListener("click",function(){var t=b.getAttribute("data-t");set(t);try{localStorage.setItem("fsb-theme",t)}catch(e){}})});
  try{var t=localStorage.getItem("fsb-theme");if(t)set(t)}catch(e){}
})();

(function(){
  function each(sel,fn){document.querySelectorAll(sel).forEach(fn);}
  if (SERVICE_FEE) each("[data-fee]",function(e){e.textContent=SERVICE_FEE;});
  if (BUSINESS_ADDRESS) {
    each("[data-addr]",function(e){e.textContent=BUSINESS_ADDRESS;});
    each("[data-addr-wrap]",function(e){e.hidden=false;});
  }
  var line=[BUSINESS_NAME,BUSINESS_ADDRESS].filter(Boolean).join(" | ");
  if (line) {
    each("[data-biz]",function(e){e.textContent=line;});
    each("[data-biz-wrap]",function(e){e.hidden=false;});
  }
})();

