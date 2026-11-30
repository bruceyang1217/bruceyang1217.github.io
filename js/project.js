/* Renders project.html?id=<project-id> from js/content.js.
   A project gets a detail page when it has a `detail` object in content.js.
   Supported detail fields (all optional; empty ones are hidden):
     background, originalWork {label,url}, setup, results, contributions,
     media [{src, alt, caption}]                                           */
(function () {
  "use strict";
  var c = window.SITE_CONTENT;
  var S = window.Site;
  var el = S.el, has = S.has;
  if (!c) return;

  S.setName(c.profile.name);
  S.renderFooter(c);

  var id = new URLSearchParams(window.location.search).get("id");
  var p = (c.projects || []).filter(function (x) { return x.id === id && S.visible(x) && x.detail; })[0];
  var root = document.getElementById("project-detail");

  if (!p) {
    document.getElementById("not-found").hidden = false;
    document.title = "Project not found · " + c.profile.name;
    return;
  }

  document.title = p.title + " · " + c.profile.name;
  var plain = el("div", { html: p.description || "" }).textContent;
  setMeta('meta[name="description"]', plain);
  setMeta('meta[property="og:title"]', p.title + " · " + c.profile.name);

  var d = p.detail;
  root.appendChild(el("header", { className: "detail-header" }, [
    el("p", { className: "entry-type type-" + (p.type || "project"), text: S.TYPE_LABELS[p.type] || S.TYPE_LABELS.project }),
    el("h1", { text: p.title }),
    S.tagList(p.tags),
    S.linkRow(p.links, ["github", "report", "demo"])
  ]));

  if (has(p.thumbnail)) {
    root.appendChild(el("div", { className: "detail-hero" }, [el("img", { src: p.thumbnail, alt: p.thumbnailAlt || p.title, loading: "lazy", decoding: "async" })]));
  }

  section("Overview", p.description, true);
  section("Background", d.background);
  if (d.originalWork && has(d.originalWork.url)) {
    root.appendChild(el("p", null, [document.createTextNode("Original work: "), S.link(d.originalWork.label || d.originalWork.url, d.originalWork.url)]));
  }
  section("Setup", d.setup);
  section("Results", d.results);
  section("My Contributions", d.contributions);

  var media = (d.media || []).filter(function (m) { return has(m.src); });
  if (media.length) {
    var wrap = el("div", { className: "detail-media" });
    media.forEach(function (m) {
      wrap.appendChild(el("figure", null, [
        el("img", { src: m.src, alt: m.alt || "", loading: "lazy", decoding: "async" }),
        has(m.caption) ? el("figcaption", { text: m.caption }) : null
      ]));
    });
    var s = el("section", { className: "section" }, [el("h2", { text: "Media" }), wrap]);
    root.appendChild(s);
  }

  function section(title, body, html) {
    if (!has(body)) return;
    root.appendChild(el("section", { className: "section" }, [
      el("h2", { text: title }),
      el("p", html ? { html: body } : { text: body })
    ]));
  }

  function setMeta(sel, val) {
    var m = document.querySelector(sel);
    if (m) m.setAttribute("content", val);
  }
})();
