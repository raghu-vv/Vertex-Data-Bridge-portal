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
