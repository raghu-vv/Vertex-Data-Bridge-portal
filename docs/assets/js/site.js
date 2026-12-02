// Mobile menu, tabs and the contact form. Without JS the site still works: the menu links are
// repeated on the home page, every tab panel shows with its own heading, and the email addresses
// are printed next to the form.
(function () {
  var b = document.querySelector(".burger"), n = document.getElementById("topnav");
  if (b && n) b.addEventListener("click", function () {
    var open = n.classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
    b.textContent = open ? "Close" : "Menu";
  });

  document.querySelectorAll(".tabset").forEach(function (set) {
    var btns = set.querySelectorAll(".seg button"), panels = set.querySelectorAll(".panel");
    function show(i) {
      btns.forEach(function (x, j) { x.setAttribute("aria-selected", j === i ? "true" : "false"); });
      panels.forEach(function (p, j) { p.hidden = j !== i; });
    }
    btns.forEach(function (x, i) { x.addEventListener("click", function () { show(i); }); });
    // A link to #panel-id (from another page or inside this one) opens that tab.
    function fromHash() {
      var id = location.hash.slice(1), hit = 0;
      var found = false;
      panels.forEach(function (p, j) { if (id && p.id === id) { hit = j; found = true; } });
      show(hit);
      // Land on the tab buttons, not inside the panel, so visitors see where they are.
      if (found) setTimeout(function () { set.scrollIntoView({ block: "start" }); }, 80);
    }
    window.addEventListener("hashchange", fromHash);
    fromHash();
  });

  // Skills explorer: pick an area, search across all areas, tap a skill for hire / profile email links.
  document.querySelectorAll(".sx").forEach(function (sx) {
    var to = sx.getAttribute("data-to");
    var cats = sx.querySelectorAll(".sx-cats button"), grps = sx.querySelectorAll(".sx-grp");
    var q = sx.querySelector(".sx-q"), none = sx.querySelector(".sx-none");
    var lead = sx.querySelector(".sx-top .lead"), act = sx.querySelector(".sx-act"), pick = sx.querySelector(".sx-pick");
    var hire = sx.querySelector(".sx-hire"), have = sx.querySelector(".sx-have");
    var chips = sx.querySelectorAll(".sx-chips li");
    var current = 0;
    function mail(subj) { return "mailto:" + to + "?subject=" + encodeURIComponent(subj); }
    function area(i) {
      current = i;
      cats.forEach(function (b, j) { b.setAttribute("aria-selected", j === i ? "true" : "false"); });
      grps.forEach(function (g, j) { g.hidden = j !== i; });
      chips.forEach(function (c) { c.hidden = false; c.classList.remove("hit"); });
      sx.classList.remove("searching");
      none.hidden = true;
    }
    cats.forEach(function (b, i) { b.addEventListener("click", function () { q.value = ""; area(i); }); });
    q.addEventListener("input", function () {
      var t = q.value.trim().toLowerCase();
      if (!t) { area(current); return; }
      var any = false;
      sx.classList.add("searching");
      cats.forEach(function (b) { b.setAttribute("aria-selected", "false"); });
      grps.forEach(function (g) {
        var n = 0;
        g.querySelectorAll(".sx-chips li").forEach(function (c) {
          var m = c.textContent.toLowerCase().indexOf(t) > -1;
          c.hidden = !m; c.classList.toggle("hit", m); if (m) n++;
        });
        g.hidden = n === 0; if (n) any = true;
      });
      none.hidden = any;
    });
    chips.forEach(function (c) {
      c.querySelector("button").addEventListener("click", function () {
        chips.forEach(function (x) { x.classList.remove("on"); });
        c.classList.add("on");
        var s = c.textContent, domain = c.closest(".sx-grp").getAttribute("data-cat") === "dom";
        pick.textContent = s;
        hire.textContent = domain ? "Hire with this domain" : "Hire for this skill";
        have.textContent = domain ? "I've worked in this domain" : "I have this skill";
        hire.href = mail("Hiring requirement: " + s);
        have.href = mail("Profile: " + s);
        act.hidden = false; lead.hidden = true;
      });
    });
    area(0);
  });

  // Contact form. Topic decides the inbox: staffing and job profiles go to staffing@, the rest to contact@.
  var f = document.getElementById("enquiry");
  if (!f) return;
  var msg = document.getElementById("form-msg");
  var topicParam = new URLSearchParams(location.search).get("topic");
  if (topicParam) {
    var pre = f.querySelector('input[name="topic"][value="' + topicParam + '"]');
    if (pre) pre.checked = true;
  }
  function say(cls, html) { msg.className = "form-msg full " + cls; msg.innerHTML = html; msg.scrollIntoView({ block: "nearest" }); }

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!f.reportValidity()) return;
    var d = new FormData(f);
    var t = f.querySelector('input[name="topic"]:checked');
    var label = t.getAttribute("data-label"), to = t.getAttribute("data-to");
    var endpoint = f.getAttribute("data-endpoint");

    if (endpoint) {
      d.append("_subject", label + " enquiry from " + d.get("name"));
      d.append("route_to", to);
      fetch(endpoint, { method: "POST", body: d, headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw 0; f.reset(); say("ok", "Thank you. We've received your message and will reply by email."); })
        .catch(function () { say("err", 'Sorry, that didn\'t send. Please email <a href="mailto:' + to + '">' + to + "</a>."); });
      return;
    }

    var body = [
      "Topic: " + label,
      "Full name: " + d.get("name"),
      "Email: " + d.get("email"),
      "Contact number: " + (d.get("phone") || "-"),
      "Company: " + (d.get("company") || "-"),
      "",
      d.get("message") || ""
    ].join("\n");
    location.href = "mailto:" + to + "?subject=" + encodeURIComponent(label + " enquiry from " + d.get("name")) +
      "&body=" + encodeURIComponent(body);
    say("ok", "Your email app should now open with your message ready. Press send to reach us at <b>" + to +
      '</b>. If nothing opened, write to <a href="mailto:' + to + '">' + to + "</a>.");
  });
})();
