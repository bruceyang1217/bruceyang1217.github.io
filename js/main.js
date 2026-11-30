/* Renders index.html from js/content.js */
(function () {
  "use strict";
  var c = window.SITE_CONTENT;
  var S = window.Site;
  var el = S.el, has = S.has, visible = S.visible;
  if (!c) return;

  S.setName(c.profile.name);

  /* ----- About ----- */
  var photo = document.getElementById("profile-photo");
  if (has(c.profile.photo)) {
    photo.src = c.profile.photo;
    photo.alt = c.profile.photoAlt || c.profile.name;
  } else {
    photo.hidden = true;
  }

  var meta = document.getElementById("person-meta");
  meta.appendChild(document.createTextNode(c.profile.title));
  meta.appendChild(el("br"));
  meta.appendChild(has(c.profile.collegeUrl) ? S.link(c.profile.college, c.profile.collegeUrl) : document.createTextNode(c.profile.college));
  meta.appendChild(document.createTextNode(", "));
  meta.appendChild(has(c.profile.universityUrl) ? S.link(c.profile.university, c.profile.universityUrl) : document.createTextNode(c.profile.university));
  meta.appendChild(el("br"));
  meta.appendChild(document.createTextNode(c.profile.location));

  var bio = document.getElementById("bio");
  (c.profile.bio || []).forEach(function (p) { bio.appendChild(el("p", { html: p })); });

  var contact = document.getElementById("contact-links");
  var contacts = [];
  if (has(c.links.email)) contacts.push(S.link("Email", "mailto:" + c.links.email));
  if (has(c.links.github)) contacts.push(S.link("GitHub", c.links.github));
  if (has(c.links.linkedin)) contacts.push(S.link("LinkedIn", c.links.linkedin));
  if (has(c.links.cv)) contacts.push(S.link("CV", c.links.cv, { target: "_blank", rel: "noopener" }));
  if (has(c.links.googleScholar)) contacts.push(S.link("Google Scholar", c.links.googleScholar));
  contacts.forEach(function (a, i) {
    if (i) contact.appendChild(el("span", { className: "sep", "aria-hidden": "true", text: "/" }));
    contact.appendChild(a);
  });
  if (has(c.links.email)) {
    contact.appendChild(el("br"));
    contact.appendChild(el("span", { className: "email-text", text: c.links.email.replace("@", " [at] ") }));
  }

  /* ----- News ----- */
  var news = (c.news || []).filter(function (n) { return visible(n) && has(n.date) && has(n.text); });
  news.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  var newsList = document.getElementById("news-list");
  if (!news.length) {
    document.getElementById("news").hidden = true;
    hideNav("news");
  }
  news.forEach(function (n) {
    newsList.appendChild(el("li", null, [
      el("time", { className: "news-date", datetime: n.date, text: S.formatDate(n.date) }),
      el("span", { className: "news-text", html: n.text })
    ]));
  });

  /* ----- Research interests ----- */
  document.getElementById("research-intro").textContent = c.researchIntro || "";
  var il = document.getElementById("interest-list");
  (c.researchInterests || []).forEach(function (r) {
    il.appendChild(el("li", null, [el("strong", { text: r.title }), has(r.text) ? document.createTextNode(" — " + r.text) : null]));
  });

  /* ----- Publications (hidden when empty) ----- */
  var pubs = (c.publications || []).filter(function (p) { return visible(p) && has(p.title) && has(p.authors) && has(p.venue); });
  if (pubs.length) {
    document.getElementById("publications").hidden = false;
    var navPub = document.querySelector('[data-nav="publications"]');
    if (navPub) navPub.hidden = false;
    var pl = document.getElementById("publication-list");
    pubs.forEach(function (p) {
      var authors = el("p", { className: "entry-authors" });
      authors.innerHTML = escapeHtml(p.authors).replace(escapeHtml(c.profile.name), "<strong>" + escapeHtml(c.profile.name) + "</strong>");
      var titleNode = has(p.links && p.links.paper) ? S.link(p.title, p.links.paper) : document.createTextNode(p.title);
      pl.appendChild(entry(p.thumbnail, p.title, [
        el("h3", { className: "entry-title" }, [titleNode]),
        authors,
        el("p", { className: "entry-venue" }, [el("em", { text: p.venue }), document.createTextNode(has(p.year) ? ", " + p.year : "")]),
        S.linkRow(p.links, ["paper", "website", "code", "video", "supplementary"])
      ]));
    });
  }

  /* ----- Projects ----- */
  var projects = (c.projects || []).filter(function (p) { return visible(p) && has(p.title); });
  var prl = document.getElementById("project-list");
  projects.forEach(function (p) {
    var links = {};
    Object.keys(p.links || {}).forEach(function (k) { links[k] = p.links[k]; });
    var row = S.linkRow(links, ["github", "report", "demo"]);
    if (p.detail) {
      var detailLink = S.link("Details", "project.html?id=" + encodeURIComponent(p.id));
      if (!row) row = el("p", { className: "link-row" });
      else row.appendChild(el("span", { className: "sep", "aria-hidden": "true", text: "|" }));
      row.appendChild(detailLink);
    }
    var titleNode = p.detail ? S.link(p.title, "project.html?id=" + encodeURIComponent(p.id)) : document.createTextNode(p.title);
    prl.appendChild(entry(p.thumbnail, p.thumbnailAlt || p.title, [
      el("p", { className: "entry-type type-" + (p.type || "project"), text: S.TYPE_LABELS[p.type] || S.TYPE_LABELS.project }),
      el("h3", { className: "entry-title" }, [titleNode]),
      el("p", { className: "entry-desc", html: p.description || "" }),
      S.tagList(p.tags),
      row
    ], p.detail ? "project.html?id=" + encodeURIComponent(p.id) : null));
  });
  if (!projects.length) { document.getElementById("projects").hidden = true; hideNav("projects"); }

  /* ----- Education & experience ----- */
  var edu = (c.education || []).filter(function (e) { return visible(e) && has(e.institution) && has(e.degree) && has(e.dates); });
  var el1 = document.getElementById("education-list");
  edu.forEach(function (e) {
    el1.appendChild(timelineItem(e.dates,
      has(e.institutionUrl) ? S.link(e.institution, e.institutionUrl) : document.createTextNode(e.institution),
      e.location, e.degree, e.detail));
  });

  var exp = (c.experience || []).filter(function (e) { return visible(e) && has(e.organization) && has(e.role) && has(e.dates); });
  if (exp.length) {
    document.getElementById("experience-block").hidden = false;
    var el2 = document.getElementById("experience-list");
    exp.forEach(function (e) {
      var sub = e.role + (has(e.advisor) ? " · Advisor: " + e.advisor : "");
      el2.appendChild(timelineItem(e.dates,
        has(e.organizationUrl) ? S.link(e.organization, e.organizationUrl) : document.createTextNode(e.organization),
        e.location, sub, e.description));
    });
  }

  /* ----- CV ----- */
  var cvp = document.getElementById("cv-links");
  if (has(c.links.cv)) {
    cvp.appendChild(document.createTextNode("My CV is available as a PDF: "));
    cvp.appendChild(S.link("View CV", c.links.cv, { target: "_blank", rel: "noopener" }));
    cvp.appendChild(el("span", { className: "sep", "aria-hidden": "true", text: "|" }));
    cvp.appendChild(S.link("Download PDF", c.links.cv, { download: c.profile.name.replace(/\s+/g, "_") + "_CV.pdf" }));
  } else {
    document.getElementById("cv").hidden = true;
    hideNav("cv");
  }

  S.renderFooter(c);

  /* ----- helpers ----- */
  function entry(thumb, alt, bodyChildren, href) {
    var row = el("article", { className: "entry" });
    if (has(thumb)) {
      var img = el("img", { src: thumb, alt: alt || "", loading: "lazy", decoding: "async", width: "240", height: "150" });
      var wrap = href ? el("a", { className: "entry-thumb", href: href, tabindex: "-1", "aria-hidden": "true" }, [img])
                      : el("div", { className: "entry-thumb" }, [img]);
      row.appendChild(wrap);
    } else {
      row.classList.add("no-thumb");
    }
    row.appendChild(el("div", { className: "entry-body" }, bodyChildren));
    return row;
  }

  function timelineItem(dates, titleNode, location, sub, detail) {
    return el("li", null, [
      el("div", { className: "tl-head" }, [
        el("span", { className: "tl-title" }, [titleNode, has(location) ? el("span", { className: "tl-loc", text: " · " + location }) : null]),
        el("span", { className: "tl-date", text: dates })
      ]),
      el("div", { className: "tl-sub", text: sub }),
      has(detail) ? el("div", { className: "tl-detail", text: detail }) : null
    ]);
  }

  function hideNav(id) {
    var a = document.querySelector('.nav-links a[href="#' + id + '"]');
    if (a) a.parentNode.hidden = true;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /* ----- Active nav link while scrolling ----- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main .section:not([hidden])").forEach(function (s) { obs.observe(s); });
  }
})();
