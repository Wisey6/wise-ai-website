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
  var history = [], busy = false, asked = [], contactShown = false, contactSent = false;
  try { history = JSON.parse(sessionStorage.getItem("wiseai-ask") || "[]"); if (!Array.isArray(history)) history = []; } catch (e) { history = []; }
  var session = "";
  try { session = sessionStorage.getItem("wiseai-ask-id") || ""; } catch (e) {}
  if (!/^[a-z0-9-]{8,40}$/.test(session)) {
    session = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : ("s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
    try { sessionStorage.setItem("wiseai-ask-id", session); } catch (e) {}
  }

  // Used when the live assistant can't be reached, so the service tiles always answer.
  var FALLBACK = {
    "What does future-proofing my business actually mean?": "It means getting your business ready for how fast AI is changing work, without betting everything on one tool.\n- Get your data in order and connected, because AI is only as useful as what it can see\n- Automate the repetitive work so your team spends time on customers\n- Build on your own accounts, so you can swap in better tools as they arrive\n- Keep people in control, and keep it secure",
    "How do you help small businesses with cyber security?": "Security is built into everything we connect, not bolted on later.\n- Multi-factor authentication and sensible access on your key accounts\n- A review of which apps and staff can see what\n- Safe handling of customer data, plus backups\n- Every automation gets only the access it needs\nFor formal certification we help you prepare and can point you to specialists.",
    "What can AI media generation do for my marketing?": "It lets you produce marketing content much faster in your own brand style: social posts, product and promo images, short videos, ad variations, website copy and email campaigns. You approve everything before it goes out.",
    "What does automated data collation look like?": "Your sales, bookings, accounts, rosters and spreadsheets get pulled into one place automatically. Nobody re-types numbers, the figures match, and the reports you check every week build themselves.",
    "How would a quoting tool work for my business?": "You enter the job details (measurements, materials, labour, options) and it produces a consistent, branded quote in minutes, so quotes go out the same day. Quotes that aren't accepted get followed up automatically.",
    "What do your AI agents and automations handle?": "The routine work that eats your week: answering enquiries, taking bookings, sending reminders, following up leads, chasing invoices and moving data between your tools. They run 24/7 on your own accounts and pull you in when something needs a human."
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

  // follow-up chips and CTA buttons are replaced each turn; an unsent contact card moves to the bottom with the next answer
  function clearExtras() {
    [].slice.call(log.querySelectorAll(".follow,.ask-cta")).forEach(function (n) { n.remove(); });
    var c = log.querySelector(".ask-contact:not(.done)");
    if (c && !c.contains(document.activeElement)) { c.remove(); contactShown = false; }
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
  // "Want Tyler to follow up?" card: posts to lead-intake with the questions asked, so the lead lands in the hub.
  function contactCard() {
    if (contactShown || contactSent) return;
    contactShown = true;
    var c = el("form", "ask-contact");
    c.setAttribute("novalidate", "");
    c.appendChild(el("b", null, "Want Tyler to work out what this looks like for you?"));
    c.appendChild(el("span", null, "Leave your details and he'll get in touch to talk it through. No obligation."));
    var row = el("div", "row");
    function field(name, ph, type, auto) { var i = el("input"); i.name = name; i.placeholder = ph; i.type = type || "text"; i.autocomplete = auto || "off"; i.maxLength = 160; i.setAttribute("aria-label", ph); row.appendChild(i); return i; }
    var fn = field("name", "Your name", "text", "name"), fb = field("business", "Business name", "text", "organization");
    var fe = field("email", "Email", "email", "email"), fp = field("phone", "Phone (optional)", "tel", "tel");
    c.appendChild(row);
    var trap = el("input", "hp"); trap.name = "website"; trap.tabIndex = -1; trap.setAttribute("aria-hidden", "true"); c.appendChild(trap);
    var foot = el("div", "foot"), btn = el("button", null, "Have Tyler reach out"), msg = el("small");
    btn.type = "submit"; foot.appendChild(btn); foot.appendChild(msg); c.appendChild(foot);
    var consent = el("small", "fine", "By sending, you agree Tyler can contact you about this. ");
    var pl = el("a", null, "Privacy"); pl.href = "privacy.html#ask"; consent.appendChild(pl); c.appendChild(consent);
    c.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = fn.value.trim(), email = fe.value.trim(), phone = fp.value.trim();
      if (!name) { msg.textContent = "Please add your name."; fn.focus(); return; }
      if (!email && !phone) { msg.textContent = "Add an email or phone so Tyler can reach you."; fe.focus(); return; }
      btn.disabled = true; msg.textContent = "Sending…";
      var summary = "Asked on the homepage assistant (session " + session + "):\n" + asked.slice(-8).map(function (q) { return "- " + q; }).join("\n");
      fetch(LEAD_INTAKE, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: email, phone: phone, business: fb.value.trim(), source: "ask", summary: summary, website: trap.value }) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (d) {
          if (d && d.ok) { contactSent = true; c.textContent = ""; c.appendChild(el("b", null, "Thanks, " + name.split(" ")[0] + ". Tyler will be in touch shortly.")); c.classList.add("done"); return; }
          btn.disabled = false;
          msg.textContent = d && d.error === "invalid_email" ? "That email doesn't look right." : d && d.error === "invalid_phone" ? "That phone number doesn't look right." : "Couldn't send. Please try again, or email tyler@wise-ai.au.";
        })
        .catch(function () { btn.disabled = false; msg.textContent = "Couldn't send. Please try again, or email tyler@wise-ai.au."; });
    });
    log.appendChild(c);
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
      body: JSON.stringify({ question: q, history: history.slice(-12), session_id: session, website: hp ? hp.value : "" }),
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
      history.push({ role: "user", content: q }, { role: "assistant", content: d.answer });
      history = history.slice(-12);
      try { sessionStorage.setItem("wiseai-ask", JSON.stringify(history)); } catch (e) {}
      typeOut(box, d.answer, function () { followUps(d.suggestions); if (onTopic) { if (!contactShown) contactCard(); else cta(d.cta); } scroll(); settle(); setBusy(false); input.focus({ preventScroll: true }); });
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
