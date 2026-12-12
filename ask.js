// "Ask Wise AI" box under the homepage hero. Talks to the public site-ask function
// (supabase/functions/site-ask). Answers are rendered as text, never as HTML.
(function () {
  "use strict";
  var ENDPOINT = "https://adfgtlhryyyrqbbgbfmx.supabase.co/functions/v1/site-ask";
  var LEAD_INTAKE = "https://adfgtlhryyyrqbbgbfmx.supabase.co/functions/v1/lead-intake";
  var form = document.getElementById("ask-form");
  if (!form) return;
  var input = document.getElementById("ask-q"), send = document.getElementById("ask-send"), log = document.getElementById("ask-log");
  var hp = form.querySelector('input[name="website"]');
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var busy = false, asked = [], contactShown = false, contactSent = false;
  var session = "";
  try { session = sessionStorage.getItem("wiseai-ask-id") || ""; } catch (e) {}
  if (!/^[a-z0-9-]{8,40}$/.test(session)) {
    session = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : ("s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
    try { sessionStorage.setItem("wiseai-ask-id", session); } catch (e) {}
  }

  // Used when the live assistant can't be reached, so the service tiles always answer.
  var FALLBACK = {
    "What does future-proofing my business actually mean?": "Getting your business ready for how fast AI is changing work.\n- Your data in order and connected\n- Repetitive work automated\n- Built on your own accounts, so you can swap tools later",
    "How do you help small businesses with cyber security?": "Security is built into everything we connect.\n- Multi-factor sign-in and sensible access on key accounts\n- Customer data handled safely, with backups\n- Each automation gets only the access it needs",
    "What can AI media generation do for my marketing?": "It produces social posts, images, short videos and ad copy in your brand style, fast. You approve everything before it goes out.",
    "What does automated data collation look like?": "Your sales, bookings, accounts and rosters are pulled into one place automatically. Nobody re-types numbers, and the figures match.",
    "How would a quoting tool work for my business?": "You enter the job details and it produces a consistent, branded quote in minutes. Quotes that aren't accepted get followed up automatically.",
    "What do your AI agents and automations handle?": "The routine work that eats your week: enquiries, bookings, reminders, follow-ups and invoice chasing. They run 24/7 on your own accounts and pull you in when a person is needed."
  };
  // One prompt per kind of business: [desktop, phone]. The phone version has to fit about 24 characters.
  var PROMPTS = [
    ["I run a plumbing business. Where would AI help?", "AI for a plumber?"],
    ["Can my café stop re-typing orders into Xero?", "Café orders into Xero?"],
    ["How could my clinic cut no-shows?", "Fewer clinic no-shows?"],
    ["I'm an electrician. Can quotes go out same day?", "Same-day sparky quotes?"],
    ["Could AI fill my salon's quiet days?", "Fill my salon's diary?"],
    ["We're a builder. Can it chase unpaid invoices?", "Chase unpaid invoices?"],
    ["Can AI answer my online store's questions?", "AI for my online store?"],
    ["I run a gym. Can it handle sign-ups and renewals?", "Gym sign-ups, automated?"],
    ["Our accounting firm drowns in client emails.", "Tame client emails?"],
    ["Can a real estate office automate follow-ups?", "Real estate follow-ups?"],
    ["I manage a venue. Can it take group bookings?", "Venue group bookings?"],
    ["Is my customer data safe if systems connect?", "Is my data kept safe?"],
    ["Can AI make social posts for my landscaping work?", "AI social posts?"],
    ["What does future-proofing mean for a small team?", "What's future-proofing?"]
  ];
  var narrow = window.matchMedia("(max-width: 600px)");
  var PLACEHOLDERS = { length: PROMPTS.length };
  PROMPTS.forEach(function (p, i) { Object.defineProperty(PLACEHOLDERS, i, { get: function () { return p[narrow.matches ? 1 : 0]; } }); });

  // Rotating prompt: an overlay that slides up and fades between prompts (the native placeholder
  // stays as the no-JS fallback). Hidden once the visitor types; pauses while the field has focus.
  var field = document.createElement("span"), ph = document.createElement("span");
  field.className = "ask-field"; ph.className = "ask-ph"; ph.setAttribute("aria-hidden", "true");
  input.parentNode.insertBefore(field, input); field.appendChild(input); field.appendChild(ph);
  ph.textContent = PLACEHOLDERS[0]; input.placeholder = "";
  function syncPh() { ph.classList.toggle("off", !!input.value); }
  input.addEventListener("input", syncPh);
  if (!reduce) {
    var pi = 0;
    setInterval(function () {
      if (document.hidden || document.activeElement === input || input.value) return;
      ph.classList.add("out");
      setTimeout(function () {
        pi = (pi + 1) % PLACEHOLDERS.length;
        ph.textContent = PLACEHOLDERS[pi];
        ph.classList.remove("out"); ph.classList.add("pre");
        void ph.offsetWidth;            // restart the transition from below
        ph.classList.remove("pre");
      }, 380);
    }, 3400);
  }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var askBox = document.querySelector(".ask-box");
  // once an answer has finished, rest on the visitor's question so the answer reads from its start
  function settle() {
    var us = log.querySelectorAll(".msg.u"), last = us[us.length - 1];
    if (last) log.scrollTop = Math.max(0, last.offsetTop - log.offsetTop - 4);
  }
  function scroll() { if (askBox) askBox.classList.toggle("chat", log.childElementCount > 0); log.scrollTop = log.scrollHeight; }

  // Plain text with "- " bullet lines, built with DOM nodes only.
  function render(box, text) {
    box.textContent = "";
    var list = null;
    text.split(/\n+/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      var m = line.match(/^[-•*]\s+(.*)$/);
      if (m) { if (!list) { list = el("ul"); box.appendChild(list); } list.appendChild(el("li", null, m[1])); }
      else { list = null; box.appendChild(el("p", null, line)); }
    });
  }
  function typeOut(box, text, done) {
    if (reduce) { render(box, text); done(); return; }
    var i = 0, step = Math.max(2, Math.round(text.length / 90));
    (function f() {
      i = Math.min(text.length, i + step);
      render(box, text.slice(0, i)); scroll();
      if (i < text.length) setTimeout(f, 16); else done();
    })();
  }

  // Stage two: the assistant picks ids from this fixed menu; names and pictures live here, never in the model's reply.
  // Drawn pictures are simple sketches of the screen; the two photos are real builds.
  function art(inner) { return '<svg viewBox="0 0 160 96" aria-hidden="true"><rect width="160" height="96" fill="#F6F7F8"/>' + inner + '</svg>'; }
  var L = function (x, y, w, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="5" rx="2.5" fill="' + (c || "#D5D9DD") + '"/>'; };
  var CARD = function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#fff" stroke="#E3E6E9"/>'; };
  var MENU = {
    quoting: { t: "Quote builder", img: "work/img/thumb-quoting.jpg" },
    os: { t: "Business operating system", img: "work/img/thumb-os.jpg" },
    leads: { t: "Lead follow-up", svg: art(CARD(14, 12, 92, 20) + L(22, 19, 50) + CARD(54, 38, 92, 20) + L(62, 45, 60, "#0A0E11") + CARD(14, 64, 92, 20) + L(22, 71, 40) + '<circle cx="132" cy="22" r="8" fill="#16A34A"/><path d="M128 22l3 3 5-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>') },
    booking: { t: "Bookings and reminders", svg: art(CARD(18, 12, 124, 72) + L(28, 21, 40, "#0A0E11") + [0, 1, 2, 3, 4].map(function (i) { return [0, 1, 2].map(function (j) { var on = (i === 1 && j === 0) || (i === 3 && j === 1) || (i === 2 && j === 2); return '<rect x="' + (28 + i * 22) + '" y="' + (34 + j * 15) + '" width="17" height="10" rx="3" fill="' + (on ? "#2563EB" : "#EEF0F2") + '"/>'; }).join(""); }).join("")) },
    invoicing: { t: "Invoice chasing", svg: art(CARD(40, 8, 80, 80) + L(50, 18, 34, "#0A0E11") + L(50, 32, 60) + L(50, 42, 60) + L(50, 52, 44) + '<rect x="50" y="66" width="38" height="13" rx="6.5" fill="#16A34A"/><path d="M61 72.5l3 3 6-6.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>') },
    enquiries: { t: "Enquiry assistant", svg: art('<rect x="16" y="14" width="78" height="22" rx="11" fill="#fff" stroke="#E3E6E9"/>' + L(28, 22, 50) + '<rect x="62" y="42" width="82" height="22" rx="11" fill="#0A0E11"/>' + L(74, 50, 56, "#fff") + '<rect x="16" y="70" width="52" height="16" rx="8" fill="#fff" stroke="#E3E6E9"/>' + L(26, 75, 30)) },
    admin: { t: "Admin automation", svg: art(CARD(12, 30, 44, 36) + L(20, 40, 28) + L(20, 51, 20) + CARD(104, 30, 44, 36) + L(112, 40, 28, "#0A0E11") + L(112, 51, 20) + '<path d="M64 48h30m-7-7l7 7-7 7" stroke="#2563EB" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>') },
    data: { t: "Data in one place", svg: art(CARD(14, 10, 132, 76) + L(24, 20, 36, "#0A0E11") + [18, 30, 24, 40, 34, 48].map(function (h, i) { return '<rect x="' + (26 + i * 19) + '" y="' + (76 - h) + '" width="12" height="' + h + '" rx="3" fill="' + (i === 5 ? "#2563EB" : "#D5D9DD") + '"/>'; }).join("")) },
    security: { t: "Security check-up", svg: art('<path d="M80 12l30 10v22c0 20-13 32-30 40-17-8-30-20-30-40V22z" fill="#fff" stroke="#E3E6E9" stroke-width="1.5"/><path d="M67 48l9 9 18-19" stroke="#16A34A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>') },
    media: { t: "Marketing content", svg: art(CARD(12, 14, 62, 68) + '<rect x="18" y="20" width="50" height="34" rx="4" fill="#EEF0F2"/><circle cx="32" cy="32" r="5" fill="#D97706"/><path d="M18 54l16-14 12 9 10-7 12 12z" fill="#D5D9DD"/>' + L(18, 62, 40) + L(18, 71, 28) + CARD(86, 14, 62, 68) + '<rect x="92" y="20" width="50" height="34" rx="4" fill="#0A0E11"/><path d="M112 30v14l12-7z" fill="#fff"/>' + L(92, 62, 40) + L(92, 71, 28)) },
    future: { t: "Future-proofing plan", svg: art('<path d="M22 74h116" stroke="#E3E6E9" stroke-width="2"/><path d="M24 70c24-2 34-14 50-22s30-14 60-30" stroke="#0A0E11" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + [[24, 70, "#D5D9DD"], [74, 48, "#D5D9DD"], [134, 18, "#2563EB"]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#fff" stroke="' + p[2] + '" stroke-width="3"/>'; }).join("")) }
  };
  var picked = [];   // titles recommended so far, sent with the lead so Tyler knows what was suggested
  function picks(list) {
    if (!Array.isArray(list)) return;
    var w = el("div", "picks");
    list.slice(0, 4).forEach(function (p) {
      var m = p && MENU[p.id]; if (!m || typeof p.why !== "string") return;
      var b = el("button", "pick"); b.type = "button";
      var pic = el("span", "pic");
      if (m.img) { var im = el("img"); im.src = m.img; im.alt = ""; im.loading = "lazy"; im.width = 480; im.height = 288; pic.appendChild(im); }
      else pic.innerHTML = m.svg;                 // fixed markup from MENU above
      b.appendChild(pic); b.appendChild(el("b", null, m.t)); b.appendChild(el("span", "why", p.why));
      b.addEventListener("click", function () { ask("How would " + m.t.toLowerCase() + " work for my business?"); });
      w.appendChild(b);
      if (picked.indexOf(m.t) < 0) picked.push(m.t);
    });
    if (w.childElementCount) log.appendChild(w);
  }

  // follow-up chips and CTA buttons are replaced each turn; the contact card stays pinned above the search bar
  function clearExtras() {
    [].slice.call(log.querySelectorAll(".follow,.ask-cta")).forEach(function (n) { n.remove(); });
    var done = form.parentNode.querySelector(".ask-contact.done");
    if (done) done.remove();
  }
  function followUps(list) {
    if (!list || !list.length) return;
    var w = el("div", "follow");
    list.forEach(function (q) { var b = el("button", null, q); b.type = "button"; b.addEventListener("click", function () { ask(q); }); w.appendChild(b); });
    log.appendChild(w);
  }
  function cta(kind) {
    if (kind !== "audit" && kind !== "book") return;
    var w = el("div", "ask-cta");
    var a1 = el("a", kind === "book" ? "go" : "", "Book a free 15 minute call"); a1.href = "book.html";
    var a2 = el("a", kind === "audit" ? "go" : "", "Take the free 2-minute audit"); a2.href = "quiz.html";
    if (kind === "book") { w.appendChild(a1); w.appendChild(a2); } else { w.appendChild(a2); w.appendChild(a1); }
    log.appendChild(w);
  }
  // Follow-up card: two fields, posts to lead-intake with the questions asked, so the lead lands in the hub.
  function contactCard() {
    if (contactShown || contactSent) return;
    contactShown = true;
    var c = el("form", "ask-contact");
    c.setAttribute("novalidate", "");
    c.appendChild(el("b", null, picked.length ? "Want the full plan for your business?" : "Want this mapped out for your business?"));
    c.appendChild(el("span", null, "Tyler will get in touch with a plan. Free, no obligation."));
    var row = el("div", "row");
    function field(name, ph, auto) { var i = el("input"); i.name = name; i.placeholder = ph; i.type = "text"; i.autocomplete = auto; i.maxLength = 160; i.setAttribute("aria-label", ph); row.appendChild(i); return i; }
    var fn = field("name", "Your name", "name"), fc = field("contact", "Email or mobile", "email");
    fc.inputMode = "email";
    var btn = el("button", null, "Get my plan"); btn.type = "submit"; row.appendChild(btn);
    c.appendChild(row);
    var trap = el("input", "hp"); trap.name = "website"; trap.tabIndex = -1; trap.setAttribute("aria-hidden", "true"); c.appendChild(trap);
    var msg = el("small", "warn"); msg.setAttribute("role", "status"); c.appendChild(msg);
    c.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = fn.value.trim(), contact = fc.value.trim(), isEmail = contact.indexOf("@") > -1;
      if (!name) { msg.textContent = "Please add your name."; fn.focus(); return; }
      if (!contact) { msg.textContent = "Add an email or mobile so Tyler can reach you."; fc.focus(); return; }
      btn.disabled = true; msg.textContent = "";
      var summary = "Asked on the homepage assistant (session " + session + "):\n" + asked.slice(-8).map(function (q) { return "- " + q; }).join("\n") + (picked.length ? "\nSuggested to them: " + picked.join(", ") : "");
      fetch(LEAD_INTAKE, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: isEmail ? contact : "", phone: isEmail ? "" : contact, source: "ask", summary: summary, website: trap.value }) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (d) {
          if (d && d.ok) { contactSent = true; c.textContent = ""; c.appendChild(el("b", null, "Thanks, " + name.split(" ")[0] + ". Tyler will be in touch shortly.")); c.classList.add("done"); return; }
          btn.disabled = false;
          msg.textContent = d && d.error === "invalid_email" ? "That email doesn't look right." : d && d.error === "invalid_phone" ? "That mobile number doesn't look right." : "Couldn't send. Please try again, or email tyler@wise-ai.au.";
        })
        .catch(function () { btn.disabled = false; msg.textContent = "Couldn't send. Please try again, or email tyler@wise-ai.au."; });
    });
    form.parentNode.insertBefore(c, form);   // pinned above the search bar, outside the scrolling log
  }

  function errorMsg(text) {
    var m = el("div", "msg a err");
    m.appendChild(document.createTextNode(text + " "));
    var a = el("a", null, "Book a quick call"); a.href = "book.html"; m.appendChild(a);
    m.appendChild(document.createTextNode(" and Tyler will answer it himself."));
    log.appendChild(m);
  }
  function setBusy(b) { busy = b; send.disabled = b; input.disabled = b; }

  function ask(q) {
    q = String(q || "").trim();
    if (!q || busy) return;
    clearExtras();
    log.appendChild(el("div", "msg u", q));
    var a = el("div", "msg a"), dots = el("span", "dots");
    dots.innerHTML = "<i></i><i></i><i></i>"; dots.setAttribute("aria-label", "Thinking");
    a.appendChild(dots); log.appendChild(a); scroll();
    input.value = ""; syncPh(); setBusy(true);

    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 35000);
    fetch(ENDPOINT, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q, session_id: session, website: hp ? hp.value : "" }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { return r.json().catch(function () { return { ok: false, error: "bad_response", status: r.status }; }); })
      .then(function (d) { finish(q, a, d); })
      .catch(function () { finish(q, a, { ok: false, error: "network" }); })
      .then(function () { clearTimeout(timer); });
  }

  function finish(q, box, d) {
    if (d && d.ok && d.answer) {
      var onTopic = d.topic !== "off_topic";
      if (onTopic) asked.push(q);
      // the cards carry the detail and the contact card carries the invitation, so only the lead-in line is shown
      var hasPicks = onTopic && Array.isArray(d.picks) && d.picks.some(function (p) { return p && MENU[p.id]; });
      var lead = d.answer.split(/\n+/).filter(function (l) { return l.trim() && !/^\s*[-•*]\s+/.test(l); })[0];
      var text = hasPicks && lead ? lead.trim().replace(/:$/, ".") : d.answer;
      typeOut(box, text, function () { if (onTopic) picks(d.picks); followUps(d.suggestions); if (onTopic) { if (!contactShown) contactCard(); else cta(d.cta); } scroll(); settle(); setBusy(false); input.focus({ preventScroll: true }); });
      return;
    }
    if (FALLBACK[q]) {
      asked.push(q);
      typeOut(box, FALLBACK[q], function () { contactShown ? cta("audit") : contactCard(); scroll(); settle(); setBusy(false); });
      return;
    }
    box.remove();
    var err = d && d.error;
    errorMsg(err === "rate_limited" ? "You've asked a lot of questions in a short time. Try again a little later, or"
      : err === "declined" ? "That one's outside what I can answer here."
      : "The assistant can't answer right now.");
    scroll(); setBusy(false);
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
  [].slice.call(document.querySelectorAll("[data-ask]")).forEach(function (b) {
    b.addEventListener("click", function () {
      ask(b.getAttribute("data-ask"));
      var box = document.querySelector(".ask-box");
      if (box) box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    });
  });
})();
