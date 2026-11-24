// Mobile menu and tabs. Without JS the site still works: the home tiles link to every page,
// and every tab panel shows with its own heading.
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
    show(0);
  });
})();
