(function () {
  "use strict";

  var C = window.CONTENT;
  if (!C) return;

  // ---------- Helpers ----------
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "className") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o && o[k]; }, C);
  }
  var ICONS = {
    email: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3 6.5l9 6.5 9-6.5"/></svg>',
    external: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  };
  function iconLink(href, label, icon, extra) {
    var a = el("a", Object.assign({ href: href }, extra || {}));
    a.innerHTML = ICONS[icon] || "";
    a.appendChild(document.createTextNode(label));
    return a;
  }
  function isExternal(url) { return /^https?:/.test(url); }

  // ---------- Simple text bindings ----------
  document.querySelectorAll("[data-bind]").forEach(function (node) {
    var v = get(node.dataset.bind);
    if (v) node.textContent = v;
  });

  var p = C.profile;
  function factRow(label, value, dot) {
    var dd = el("dd", {}, [dot ? el("span", { className: "dot", "aria-hidden": "true" }) : null]);
    dd.appendChild(document.createTextNode(value));
    return el("div", {}, [el("dt", { text: label }), dd]);
  }
  var heroFacts = document.getElementById("hero-facts");
  heroFacts.replaceChildren.apply(heroFacts, p.facts.map(function (f) { return factRow(f.label, f.value); }));
  if (p.available) heroFacts.appendChild(factRow("Status", "Available for new projects", true));
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------- Contact + social ----------
  var email = document.getElementById("email-link");
  email.href = "mailto:" + p.email;
  email.innerHTML = ICONS.email;
  email.appendChild(document.createTextNode(p.email));

  function linkItems(withResume) {
    var items = [];
    var ext = { target: "_blank", rel: "noopener" };
    if (p.links.linkedin) items.push(el("a", Object.assign({ href: p.links.linkedin, text: "LinkedIn" }, ext)));
    if (p.links.github) items.push(el("a", Object.assign({ href: p.links.github, text: "GitHub" }, ext)));
    if (withResume && p.resume) items.push(el("a", { href: p.resume, download: "", text: "Résumé" }));
    return items.map(function (a) { return el("li", {}, [a]); });
  }
  var social = document.getElementById("social");
  social.replaceChildren.apply(social, linkItems(false));
  var footer = document.getElementById("social-footer");
  footer.replaceChildren.apply(footer, linkItems(true));

  // ---------- Projects ----------
  function projectFacts(proj) {
    return proj.facts.concat({ label: "Built with", value: proj.tags.join(", ") })
      .map(function (f) { return factRow(f.label, f.value); });
  }
  function projectLinks(proj) {
    var links = [];
    function add(url, label, icon) {
      if (url) links.push(iconLink(url, label, icon, { className: "btn btn--quiet", target: "_blank", rel: "noopener" }));
    }
    add(proj.live, proj.liveLabel || "Live demo", "external");
    add(proj.code, proj.backend ? "Frontend code" : "Code", "external");
    add(proj.backend, "Backend code", "external");
    return links;
  }
  function imageAlt(proj) { return (proj.drawing ? "Drawing of " : "Screenshot of ") + proj.title; }

  var projectsWrap = document.getElementById("projects");
  C.projects.forEach(function (proj, i) {
    var feature = i === 0;
    var media = el("img", {
      className: "shot" + (proj.drawing ? " shot--drawing" : ""),
      src: proj.image, alt: imageAlt(proj),
      width: "800", height: "500", loading: feature ? "eager" : "lazy", decoding: "async",
    });
    if (proj.screens && proj.screens.length) {
      media = el("button", { type: "button", className: "zoom", "aria-label": "View screenshots of " + proj.title }, [
        media, el("span", { className: "zoom__hint", "aria-hidden": "true", text: "View screenshots" }),
      ]);
      media.addEventListener("click", function () { openLightbox(proj, 0); });
    }

    var actions = projectLinks(proj);
    if (proj.caseStudy) {
      var more = el("button", { type: "button", className: "btn btn--secondary", "aria-label": "Read case study: " + proj.title, text: "Read case study" });
      more.addEventListener("click", function () { openCaseStudy(proj); });
      actions.unshift(more);
    }
    actions = el("div", { className: "actions" }, actions);

    var name = el("h3", { className: "project__title", text: proj.title });
    var text = el("p", { className: "project__text" }, [el("strong", { text: proj.kind + "." })]);
    text.appendChild(document.createTextNode(" " + proj.outcome));
    var facts = el("dl", { className: "facts" }, projectFacts(proj));

    projectsWrap.appendChild(feature
      ? el("article", { className: "project project--feature" }, [
          media, el("div", { className: "split" }, [el("div", {}, [name, text, actions]), facts]),
        ])
      : el("article", { className: "project" }, [media, el("div", {}, [name, text, facts, actions])]));
  });

  // ---------- Case-study dialog ----------
  var dialog = document.getElementById("case-study");
  var lastTrigger = null;
  function openCaseStudy(proj) {
    lastTrigger = document.activeElement;
    var img = document.getElementById("cs-img");
    img.src = proj.detailImage || proj.image;
    img.alt = imageAlt(proj);
    document.getElementById("cs-title").textContent = proj.title;
    document.getElementById("cs-kind").textContent = proj.kind;
    var factList = document.getElementById("cs-facts");
    factList.replaceChildren.apply(factList, projectFacts(proj));
    document.getElementById("cs-problem").textContent = proj.caseStudy.problem;
    document.getElementById("cs-solution").textContent = proj.caseStudy.solution;
    document.getElementById("cs-result").textContent = proj.caseStudy.result;
    var links = document.getElementById("cs-links");
    var cta = el("a", { href: "#contact", className: "btn btn--primary", text: "Start a similar project" });
    cta.addEventListener("click", function () { dialog.close(); });
    links.replaceChildren.apply(links, [cta].concat(projectLinks(proj)));
    currentProject = proj;
    var zoom = document.getElementById("cs-zoom");
    var hasScreens = !!(proj.screens && proj.screens.length);
    zoom.disabled = !hasScreens;
    zoom.querySelector(".zoom__hint").hidden = !hasScreens;
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  var currentProject = null;
  document.getElementById("cs-zoom").addEventListener("click", function () {
    if (!currentProject || !currentProject.screens) return;
    var detail = currentProject.detailImage || currentProject.image;
    // Start on the screenshot that matches the picture shown, if there is one.
    var start = currentProject.detailScreen || 0;
    if (currentProject.detailScreen == null) {
      currentProject.screens.forEach(function (sc, i) { if (sc.src.split("/").pop() === detail.split("/").pop()) start = i; });
    }
    openLightbox(currentProject, start);
  });

  // ---------- Screenshot lightbox ----------
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbStage = document.getElementById("lb-stage");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");
  var lbState = { proj: null, i: 0, trigger: null };
  function showScreen(i) {
    var list = lbState.proj.screens;
    lbState.i = Math.max(0, Math.min(i, list.length - 1));
    var sc = list[lbState.i];
    lbImg.removeAttribute("width");
    lbImg.removeAttribute("height");
    lbImg.src = sc.src;
    lbImg.alt = lbState.proj.title + " — " + sc.caption;
    document.getElementById("lb-caption").textContent = lbState.proj.title + " · " + sc.caption;
    document.getElementById("lb-count").textContent = list.length > 1 ? (lbState.i + 1) + " / " + list.length : "";
    lbPrev.disabled = lbState.i === 0;
    lbNext.disabled = lbState.i === list.length - 1;
    lbPrev.hidden = lbNext.hidden = list.length < 2;
    lbStage.scrollTop = lbStage.scrollLeft = 0;
  }
  function openLightbox(proj, i) {
    lbState.proj = proj;
    lbState.trigger = document.activeElement;
    showScreen(i || 0);
    lb.showModal();
  }
  lbPrev.addEventListener("click", function () { showScreen(lbState.i - 1); });
  lbNext.addEventListener("click", function () { showScreen(lbState.i + 1); });
  document.getElementById("lb-close").addEventListener("click", function () { lb.close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", function (e) {
    // On phones the screenshot scrolls sideways, so leave the arrow keys to it.
    if (e.target === lbStage && lbStage.scrollWidth > lbStage.clientWidth) return;
    if (e.key === "ArrowRight") { e.preventDefault(); showScreen(lbState.i + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); showScreen(lbState.i - 1); }
  });
  lb.addEventListener("close", function () { if (lbState.trigger) lbState.trigger.focus(); });
  document.getElementById("cs-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { if (lastTrigger) lastTrigger.focus(); });

  // ---------- Services ----------
  var servicesWrap = document.getElementById("services-list");
  C.services.forEach(function (s) {
    servicesWrap.appendChild(el("article", { className: "column" }, [el("h3", { text: s.title }), el("p", { text: s.text })]));
  });

  // ---------- About ----------
  var photo = document.getElementById("photo");
  if (p.photo) { photo.src = p.photo; photo.alt = "Portrait of " + p.name; photo.hidden = false; }
  var bio = document.getElementById("bio");
  C.about.bio.forEach(function (t) { bio.appendChild(el("p", { text: t })); });
  var skills = document.getElementById("skills");
  C.about.skills.forEach(function (s) { skills.appendChild(factRow(s.label, s.value)); });
  var resume = document.getElementById("resume-link");
  if (p.resume) resume.href = p.resume; else resume.hidden = true;

  // ---------- Testimonials (hidden when empty) ----------
  if (C.testimonials && C.testimonials.length) {
    document.getElementById("testimonials").hidden = false;
    var tWrap = document.getElementById("testimonials-list");
    C.testimonials.forEach(function (t) {
      var cap = el("figcaption", {}, [el("strong", { text: t.name }), document.createTextNode(t.role || "")]);
      tWrap.appendChild(el("figure", { className: "column testimonial" }, [
        el("blockquote", { text: "“" + t.quote + "”" }), cap,
      ]));
    });
  }

  // ---------- Phone menu ----------
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");
  function setMenu(open) {
    navLinks.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }
  function menuIsOpen() { return navLinks.classList.contains("is-open"); }
  navToggle.addEventListener("click", function () { setMenu(!menuIsOpen()); });
  navLinks.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", function (e) {
    if (menuIsOpen() && !e.target.closest(".site-header")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuIsOpen()) { setMenu(false); navToggle.focus(); }
  });

  // ---------- Theme toggle ----------
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  function syncToggle() {
    var dark = root.dataset.theme === "dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  toggle.addEventListener("click", function () {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
    syncToggle();
  });
  syncToggle();
})();
