/* Apni IDs yahan badlo */
const GOOGLE_TAG_ID = "G-WS0V0LT6TP";
const GOOGLE_CONVERSION = "";   // example: "AW-1234567890/AbCdEfGh"
const WHATSAPP_NUMBER = "919417428447";

const $ = i => document.getElementById(i);

// default WhatsApp message on every page
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hello Fast Slot Booking, I have an enquiry from India.');
});

// Contact page: enquiry form and estimate
if ($('f')) {
const sets={cs:['Application help','Application + appointment','Appointment only'],cl:['Any location','Mumbai','Chennai','Kolkata','Hyderabad','Delhi']},price=[6999,19999,12999];
const cats=[['B1/B2','Tourist or business',185],['F-1','Student',185],['F-2','Family of F-1',185],['M-1','Vocational student',185],['M-2','Family of M-1',185],['J-1','Exchange visitor',185],['J-2','Family of J-1',185],['H-1B','Specialty worker',205],['H-4','Family of H visa holder',205],['L-1','Intra-company transfer',205],['L-2','Family of L-1',205],['R-1','Religious worker',205],['R-2','Family of R-1',205],['C-1','Transit',185],['C-1/D','Crew and transit',185]];
$('cat').innerHTML=cats.map((c,i)=>`<option value="${i}">${c[0]}, ${c[1]}</option>`).join('');
for(const k in sets)$(k).innerHTML=sets[k].map((t,i)=>`<label><input type="radio" name="${k}" id="${k}${i}" value="${t}"${i?'':' checked'}><span>${t}</span></label>`).join('');
const pick=k=>document.querySelector(`input[name=${k}]:checked`).value;
const draw=()=>{
  const c=cats[$('cat').value],n=Math.min(20,Math.max(1,Math.floor($('ppl').value)||1)),k=sets.cs.indexOf(pick('cs'));
  $('e1').textContent=$('cat').value==='0'?'₹'+(price[k]*n).toLocaleString('en-IN'):'Confirmed on WhatsApp';$('e3').textContent=k?'₹0 advance':'₹'+(499*n).toLocaleString('en-IN')+', part of our fee';$('e2').textContent='$'+c[2]*n;
  const m=['Hello Fast Slot Booking, I have an enquiry.','',`Name: ${$('nm').value.trim()}`,`Package: ${pick('cs')}`,`Visa category: ${c[0]}`,`Applying from: India`,`Preferred location: ${pick('cl')}`,`Travel plan: ${$('when').value.trim()}`,`Applicants: ${n}`].join('\n');
  $('msg').textContent=m;
  const u='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(m);
  $('send').href=u;document.querySelectorAll('[data-wa]').forEach(a=>a.href=u);
};
$('f').addEventListener('input',draw);$('f').addEventListener('change',draw);
$('f').addEventListener('submit',e=>e.preventDefault());
draw();

const want={application:0,both:1,appointment:2}[location.hash.slice(1)];
if(want!==undefined){$('cs'+want).checked=true;draw();$('enquiry').scrollIntoView()}
}

// Visa guide: interview practice
if ($('qq')) {
const Q=[['What is the purpose of your trip?','Answer in one or two sentences: what you will do, where, and with whom.'],['How long will you stay?','Give dates that match your DS-160 and your leave from work or studies.'],['Who is paying for your trip?','Name the person or company. Know roughly what the trip costs and how it is covered.'],['What do you do in India?','State your job, business or course plainly, and how long you have been doing it.'],['Have you travelled abroad before?','List the main countries and years. If you have not travelled, simply say so.'],['Do you have family in the United States?','Say yes or no honestly. Relationships should match your DS-160.'],['Have you been refused a visa before?','Tell the truth and mention what has changed since then.']];
let q=0;const go=d=>{q=(q+d+Q.length)%Q.length;$('qn').textContent=`Question ${q+1} of ${Q.length}`;$('qq').textContent=Q[q][0];$('qt').textContent=Q[q][1]};
$('pv').addEventListener('click',()=>go(-1));$('nx').addEventListener('click',()=>go(1));
}

// Visa guide: renewal check
if ($('rr')) {
const rs=['r1','r2','r3','r4'],rw=()=>{const k=rs.filter(i=>$(i).checked).length;$('rr').className=k===4?'ok':'';$('rr').textContent=k===4?'You may be able to renew without an interview. Message us and we will go through the official conditions with you.':k?`${k} of 4 ticked. If any one is not true for you, plan for an interview.`:'Tick all that apply. All four are needed.'};
for(const i of rs)$(i).addEventListener('change',rw);rw();
}

// Google tag, only on the live website
if (GOOGLE_TAG_ID && /(^|\.)fastslotbooking\.in$/.test(location.hostname)) {
  const s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GOOGLE_TAG_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', GOOGLE_TAG_ID);
  document.addEventListener('click', e => {
    if (GOOGLE_CONVERSION && e.target.closest('a[href*="wa.me"]')) gtag('event', 'conversion', { send_to: GOOGLE_CONVERSION });
  });
}
