/* Menus, section highlighting and phone figures for Applied Money and Banking. */
(function () {
  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var menu = document.getElementById("menu"), buttons = $(".menu-button");
  var side = document.querySelector(".right .toc-list");

  /* Phone menu: copy this page's sections under the current page */
  var current = menu.querySelector(".current");
  var chapter = document.querySelector("article[data-chapter]");
  if (side && current && chapter) {
    var copy = side.cloneNode(true);
    copy.removeAttribute("id");
    $("[id]", copy).forEach(function (e) { e.removeAttribute("id"); });
    current.parentNode.setAttribute("data-chapter", "");
    current.parentNode.style.cssText = chapter.style.cssText;
    current.parentNode.appendChild(copy);
  }
  $(".toc-list > li").forEach(function (li) {
    var sub = li.querySelector("ul");
    if (!sub) return;
    li.classList.add("has-sub");
    if (!menu.contains(li)) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "plus";
    b.setAttribute("aria-label", "Subsections of " + li.querySelector("a").textContent);
    b.setAttribute("aria-expanded", "false");
    sub.hidden = true;
    li.insertBefore(b, sub);
    b.addEventListener("click", function () {
      sub.hidden = !sub.hidden;
      b.setAttribute("aria-expanded", String(!sub.hidden));
    });
  });
  $(".fold").forEach(function (b) {
    var list = document.getElementById(b.getAttribute("aria-controls"));
    if (!list) { b.remove(); return; }
    b.addEventListener("click", function () {
      list.hidden = !list.hidden;
      b.setAttribute("aria-expanded", String(!list.hidden));
    });
  });

  function setMenu(open) {
    menu.hidden = !open;
    buttons.forEach(function (b) { b.setAttribute("aria-expanded", String(open)); b.textContent = open ? "Close" : "Menu"; });
    if (open && current) menu.scrollTop = Math.max(0, current.offsetTop - 60);
  }
  buttons.forEach(function (b) { b.addEventListener("click", function () { setMenu(menu.hidden); }); });
  document.addEventListener("click", function (e) {
    if (menu.hidden || e.target.closest(".menu-button")) return;
    if (!menu.contains(e.target) || e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) {
      setMenu(false);
      buttons.forEach(function (b) { if (b.offsetParent) b.focus(); });
    }
  });

  /* Keep the current chapter in view in the left panel */
  var left = document.querySelector(".left .stick"), here = document.querySelector(".left .current");
  if (here && here.offsetTop + here.offsetHeight > left.clientHeight - 20) left.scrollTop = here.offsetTop - left.clientHeight / 2;

  /* Highlight the section on screen (a subsection highlights its section too) */
  var links = $(".toc-list a"), map = {};
  links.forEach(function (a) { var id = decodeURIComponent(a.hash.slice(1)); (map[id] = map[id] || []).push(a); });
  var heads = $("article h2[id], article h3[id]").filter(function (h) { return map[h.id]; }), last = null;
  function mark() {
    var best = heads[0];
    heads.forEach(function (h) { if (h.getBoundingClientRect().top < window.innerHeight * 0.3) best = h; });
    if (!best || best === last) return;
    last = best;
    links.forEach(function (a) { a.classList.remove("now"); a.removeAttribute("aria-current"); });
    map[best.id].forEach(function (a) {
      a.classList.add("now"); a.setAttribute("aria-current", "true");
      var top = a.closest(".toc-list > li");
      if (top && top.firstElementChild !== a) top.firstElementChild.classList.add("now");
    });
  }
  window.addEventListener("scroll", mark, { passive: true });
  window.addEventListener("resize", mark);
  mark();

  /* Wide tables scroll inside their own box */
  $("article table").forEach(function (t) {
    var d = document.createElement("div");
    d.className = "table-box";
    t.parentNode.insertBefore(d, t); d.appendChild(t);
  });
})();
