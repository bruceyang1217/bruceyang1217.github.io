/* Shared helpers used by index.html and project.html */
(function () {
  "use strict";

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  var TYPE_LABELS = {
    research: "Original research",
    reproduction: "Reproduction study",
    course: "Course project",
    thesis: "Undergraduate thesis",
    project: "Project"
  };

  var LINK_LABELS = {
    paper: "Paper",
    website: "Project Page",
    code: "Code",
    github: "GitHub",
    report: "Report",
    demo: "Demo",
    video: "Video",
    supplementary: "Supplementary"
  };

  function has(v) {
    return typeof v === "string" ? v.trim() !== "" : v !== undefined && v !== null;
  }

  function visible(item) {
    return item && item.show !== false;
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === undefined || v === null || v === false) return;
        if (k === "html") node.innerHTML = v;
        else if (k === "text") node.textContent = v;
        else if (k === "className") node.className = v;
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url);
  }

  function link(text, url, extra) {
    var attrs = { href: url, text: text };
    if (isExternal(url)) {
      attrs.target = "_blank";
      attrs.rel = "noopener noreferrer";
    }
    if (extra) Object.keys(extra).forEach(function (k) { attrs[k] = extra[k]; });
    return el("a", attrs);
  }

  /* Pipe-separated row of available links; returns null when none exist. */
  function linkRow(links, order) {
    if (!links) return null;
    var keys = order || Object.keys(links);
    var anchors = keys
      .filter(function (k) { return has(links[k]); })
      .map(function (k) { return link(LINK_LABELS[k] || k, links[k]); });
    if (!anchors.length) return null;
    var p = el("p", { className: "link-row" });
    anchors.forEach(function (a, i) {
      if (i) p.appendChild(el("span", { className: "sep", "aria-hidden": "true", text: "|" }));
      p.appendChild(a);
    });
    return p;
  }

  function formatDate(str) {
    if (!has(str)) return "";
    var parts = String(str).split("-");
    var y = parts[0], m = parseInt(parts[1], 10);
    return m ? MONTHS[m - 1] + " " + y : y;
  }

  function formatLongDate(str) {
    var parts = String(str).split("-");
    var d = parseInt(parts[2], 10);
    var base = formatDate(str);
    if (!d) return base;
    var p = base.split(" ");
    return p[0] + " " + d + ", " + p[1];
  }

  function tagList(tags) {
    if (!tags || !tags.length) return null;
    var ul = el("ul", { className: "tags", "aria-label": "Topics" });
    tags.forEach(function (t) { ul.appendChild(el("li", { text: t })); });
    return ul;
  }

  /* "Course project · Visual SLAM, Deep Learning" — a plain metadata line */
  function projectMeta(p) {
    var node = el("p", { className: "entry-meta" });
    node.appendChild(el("span", { className: "kind", text: TYPE_LABELS[p.type] || TYPE_LABELS.project }));
    if (p.tags && p.tags.length) node.appendChild(document.createTextNode(" · " + p.tags.join(", ")));
    return node;
  }

  function setName(name) {
    document.querySelectorAll('[data-field="name"]').forEach(function (n) { n.textContent = name; });
  }

  function renderFooter(c) {
    var footer = document.getElementById("footer-links");
    if (footer) {
      var items = [];
      if (has(c.links.email)) items.push(link("Email", "mailto:" + c.links.email));
      if (has(c.links.github)) items.push(link("GitHub", c.links.github));
      if (has(c.links.linkedin)) items.push(link("LinkedIn", c.links.linkedin));
      if (has(c.links.googleScholar)) items.push(link("Google Scholar", c.links.googleScholar));
      items.forEach(function (a, i) {
        if (i) footer.appendChild(el("span", { className: "sep", "aria-hidden": "true", text: "|" }));
        footer.appendChild(a);
      });
    }
    var updated = has(c.lastUpdated) ? c.lastUpdated : new Date(document.lastModified).toISOString().slice(0, 10);
    var t = document.getElementById("last-updated");
    if (t) { t.textContent = formatLongDate(updated); t.setAttribute("datetime", updated); }
    var y = document.getElementById("footer-year");
    if (y) y.textContent = String(updated).slice(0, 4);
  }

  window.Site = {
    TYPE_LABELS: TYPE_LABELS,
    has: has, visible: visible, el: el, link: link, linkRow: linkRow,
    formatDate: formatDate, tagList: tagList, projectMeta: projectMeta, setName: setName, renderFooter: renderFooter
  };
})();
