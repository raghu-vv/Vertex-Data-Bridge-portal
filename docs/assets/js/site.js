// Mobile menu toggle. The site works without JS; this only collapses the nav on small screens.
(function () {
  var b = document.querySelector(".nav-toggle"), n = document.getElementById("nav");
  if (!b || !n) return;
  b.addEventListener("click", function () {
    var open = n.classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
    b.textContent = open ? "Close" : "Menu";
  });
})();
