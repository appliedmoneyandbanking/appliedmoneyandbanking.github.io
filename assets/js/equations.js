/* Makes long equations fit narrow screens. After MathJax draws a page, any display equation wider
   than its column is redrawn from its own TeX: the left side on its own line, each "=" step below
   it, and long sums split at + and -. The words and symbols never change, only the line breaks. */
(function () {
  /* Split at top-level characters (outside braces, \left...\right and environments) */
  function pieces(t, chars) {
    var out = [], cur = "", d = 0, i = 0, m;
    while (i < t.length) {
      var c = t[i];
      if (c === "\\") {
        m = /^\\([a-zA-Z]+|.)/.exec(t.slice(i));
        var w = m[1];
        if (w === "left" || w === "begin") d++;
        if (w === "right" || w === "end") d--;
        if (!d && (chars.indexOf("\\" + w) >= 0)) { out.push(cur); cur = m[0]; }
        else cur += m[0];
        i += m[0].length; continue;
      }
      if (c === "{" || c === "(" || c === "[") d++;
      if (c === "}" || c === ")" || c === "]") d--;
      if (!d && chars.indexOf(c) >= 0) { out.push(cur); cur = c; } else cur += c;
      i++;
    }
    out.push(cur);
    return out;
  }
  function rowsOf(t) {
    var out = [], cur = "", d = 0, i = 0;
    while (i < t.length) {
      if (t.substr(i, 6) === "\\begin") d++;
      if (t.substr(i, 4) === "\\end") d--;
      if (t[i] === "{") d++;
      if (t[i] === "}") d--;
      if (!d && t.substr(i, 2) === "\\\\") { out.push(cur); cur = ""; i += 2; var g = /^\s*\[[^\]]*\]/.exec(t.slice(i)); if (g) i += g[0].length; continue; }
      if (t[i] === "\\") { cur += t.substr(i, 2); i += 2; continue; }
      cur += t[i++];
    }
    out.push(cur);
    return out;
  }
  var REL = ["=", "<", ">", "\\approx", "\\leq", "\\geq", "\\le", "\\ge", "\\implies", "\\Rightarrow", "\\rightarrow", "\\to"];
  var TRIES = [null, [3, "+-"], [2, "+-"], [1, "+-"], [1, "+-x"], [1, "+-x", true]];
  /* Rough number of characters a piece of TeX takes up */
  function size(t) {
    return t.replace(/\\[dt]?frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, function (m, a, b) { return a.length > b.length ? a : b; })
      .replace(/\\(text|textit|left|right|displaystyle)\b/g, "").replace(/\\[a-zA-Z]+/g, "x").replace(/[\\{}\s^_]/g, "").length;
  }
  function signs(k) { return k === "+-x" ? ["+", "-", "\\times"] : ["+", "-"]; }
  /* Long numerators: stack the terms, e.g. (a + b + c) / 3 with a, b and c on separate lines */
  function stack(tex) {
    return tex.replace(/\\frac\{((?:[^{}]|\{[^{}]*\})*)\}/g, function (all, top) {
      var t = pieces(top, ["+", "-"]);
      if (t.length < 2 || top.length < 40) return all;
      return "\\frac{\\begin{array}{c}" + t.map(function (x, i) { return (i ? "{}" : "") + x.trim(); }).join("\\\\") + "\\end{array}}";
    });
  }
  function narrow(tex, how) {
    if (how && how[2]) tex = stack(tex);
    var m = /^\s*\\begin\{(align\*?|aligned|gather\*?)\}([\s\S]*)\\end\{\1\}\s*$/.exec(tex);
    var rows = rowsOf(m ? m[2] : tex), out = [], pad = "\\quad ";
    rows.forEach(function (r) {
      r = r.replace(/([^\\])&/g, "$1").replace(/^\s*&/, "").trim();
      if (!r) return;
      var k = -1, lead = "", start = function (x) { return REL.some(function (c) { return x.indexOf(c) === 0; }) && !/^\\(implies|Rightarrow)/.test(x); };
      pieces(r, REL).forEach(function (step) {
        step = step.trim();
        if (!step) return;
        k++;
        /* A short left side (P_0, 3.7%, => x) stays on the line with its first step */
        if (k === 0 && !start(step)) { pad = "\\quad "; if (size(step) <= 7) { lead = step; return; } }
        var rel = k > 0 || start(step);
        var head = rel ? pad : "", more = rel ? pad + "\\quad " : "\\quad ";
        if (lead) { head = lead; pad = "\\phantom{" + lead + "}"; more = pad + "\\quad "; lead = ""; }
        if (!how || size(step) <= 20) { out.push([head, step]); return; }
        var line = "", n = 0, first = true;
        function flush() { out.push([first ? head : more, line.trim()]); line = ""; n = 0; first = false; }
        pieces(step, signs(how[1])).forEach(function (t) {
          /* a sign with nothing before it is a negative number, not a new term */
          var bare = /^\s*((=|<|>|\\[a-zA-Z]+)\s*)?$/.test(line) || /\\times\s*$/.test(line);
          if (n >= how[0] && !bare) flush();
          line += t;
          if (t.trim() && !/^(=|<|>|\\[a-zA-Z]+)$/.test(t.trim())) n++;
        });
        if (line.trim()) flush();
      });
      if (lead) out.push(["", lead]);
    });
    return "\\begin{array}{l}" + out.map(function (o) {
      return "\\displaystyle " + o[0] + (o[0] ? "{}" : "") + o[1];
    }).join("\\\\[6pt]") + "\\end{array}";
  }
  /* A formula inside a sentence becomes several short formulas, so the line can break between them */
  function inline(tex) {
    var out = [];
    pieces(tex, REL).forEach(function (step, k) {
      var line = "";
      pieces(step, ["+", "-", "\\times"]).forEach(function (t) {
        if (line.trim() && !/^\s*((=|<|>|\\[a-zA-Z]+)\s*)?$/.test(line)) { out.push(line); line = ""; }
        line += t;
      });
      if (line.trim()) out.push(line);
    });
    return out.map(function (t, i) { return (i ? "{}" : "") + t.trim(); });
  }

  var items = null, width = 0;
  function collect() {
    items = MathJax.startup.document.getMathItemsWithin(document.body).filter(function (m) { return m.typesetRoot && m.typesetRoot.isConnected; })
      .map(function (m) { return { tex: m.math, display: m.display, root: m.typesetRoot, full: m.typesetRoot, tried: {}, size: m.typesetRoot.style.fontSize }; });
  }
  function put(it, node) { if (it.root !== node) { it.root.replaceWith(node); it.root = node; } }
  function wide(it) {
    var m = it.root.querySelector("mjx-math"), box = it.display ? it.root : it.root.parentElement;
    if (!m || !box) return 0;
    var room = box.clientWidth;
    if (!it.display) {
      while (box && !room) { box = box.parentElement; room = box ? box.clientWidth : 0; }
      if (box) { var c = getComputedStyle(box); room -= parseFloat(c.paddingLeft) + parseFloat(c.paddingRight); }
    }
    var w = m.getBoundingClientRect().width;
    return w > room + 1 ? w / room : 0;
  }
  function make(it, i) {
    if (it.tried[i] !== undefined) return it.tried[i];
    var node = null;
    try {
      if (it.display) node = MathJax.tex2chtml(narrow(it.tex, TRIES[i]), { display: true });
      else {
        node = document.createElement("span");
        node.className = "long-formula";
        inline(it.tex).forEach(function (t, k) {
          if (k) node.appendChild(document.createElement("wbr"));
          node.appendChild(MathJax.tex2chtml(t, { display: false }));
        });
      }
      if (node.querySelector("mjx-merror")) node = null;
    } catch (e) { node = null; }
    return (it.tried[i] = node);
  }
  function styles() { MathJax.startup.document.updateDocument(); }
  function fit(scope) {
    if (!window.MathJax || !MathJax.startup || !MathJax.startup.document) return;
    if (!items) collect();
    var list = items.filter(function (it) { return it.root.isConnected && scope.contains(it.root) && it.root.getClientRects().length; });
    list.forEach(function (it) { put(it, it.full); it.root.style.fontSize = it.size || ""; });
    var left = list.filter(wide);
    for (var i = 0; i < TRIES.length && left.length; i++) {
      left.forEach(function (it) {
        if (!it.display && i) return;
        var n = make(it, i);
        if (n) { if (it.display && n.style.fontSize) n.style.fontSize = ""; put(it, n); }
      });
      styles();
      left = left.filter(function (it) { return it.display && wide(it); });
    }
    left.forEach(function (it) {   /* last resort: slightly smaller, then sideways scrolling */
      var over = wide(it);
      if (over && over < 1.45) it.root.style.fontSize = (parseFloat(getComputedStyle(it.root).fontSize) / over * 0.98).toFixed(1) + "px";
    });
  }
  /* \Bar is an amsmath command that MathJax does not know */
  window.MathJax = { tex: { macros: { Bar: ["\\bar{#1}", 1] } }, startup: { pageReady: function () {
    return MathJax.startup.defaultPageReady().then(function () {
      width = window.innerWidth;
      fit(document.body);
      var t;
      window.addEventListener("resize", function () {
        clearTimeout(t);
        t = setTimeout(function () { if (Math.abs(window.innerWidth - width) > 1) { width = window.innerWidth; fit(document.body); } }, 150);
      });
      /* Equations inside "Show answer" have no width until it is opened */
      document.addEventListener("toggle", function (e) { if (e.target.open) fit(e.target); }, true);
      document.documentElement.classList.add("math-ready");
    });
  } } };
})();
