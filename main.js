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
    linkedin: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="3"/><path d="M7.5 10v6.5M7.5 7.3v.2M11.5 16.5V10m0 3c0-1.7 1.2-3 2.7-3s2.3 1 2.3 2.8v3.7"/></svg>',
    github: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    email: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3 6.5l9 6.5 9-6.5"/></svg>',
    external: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    code: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>',
  };
  var SERVICE_ICONS = [
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21h8"/></svg>',
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM4 9h16M9 13h6"/></svg>',
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>',
  ];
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

  function socialItems() {
    var items = [];
    if (p.links.linkedin) items.push(iconLink(p.links.linkedin, "LinkedIn", "linkedin", { target: "_blank", rel: "noopener" }));
    if (p.links.github) items.push(iconLink(p.links.github, "GitHub", "github", { target: "_blank", rel: "noopener" }));
    return items;
  }
  ["social", "social-footer"].forEach(function (id) {
    var list = document.getElementById(id);
    socialItems().forEach(function (a) { list.appendChild(el("li", {}, [a])); });
  });

  // ---------- Projects ----------
  var projectsWrap = document.getElementById("projects");
  C.projects.forEach(function (proj, i) {
    var tags = el("ul", { className: "tags", "aria-label": "Built with" },
      proj.tags.map(function (t) { return el("li", { text: t }); }));

    var actions = el("div", { className: "project-card__actions" });
    if (proj.caseStudy) {
      var more = el("button", { type: "button", className: "btn btn--primary", text: "Read case study" });
      more.addEventListener("click", function () { openCaseStudy(proj); });
      actions.appendChild(more);
    }
    if (proj.live) actions.appendChild(iconLink(proj.live, proj.liveLabel || "Live demo", "external", { className: "btn btn--secondary", target: "_blank", rel: "noopener" }));
    if (proj.code) actions.appendChild(iconLink(proj.code, proj.backend ? "Frontend" : "Code", "code", { className: "btn btn--secondary", target: "_blank", rel: "noopener" }));
    if (proj.backend) actions.appendChild(iconLink(proj.backend, "Backend", "code", { className: "btn btn--secondary", target: "_blank", rel: "noopener" }));

    var img = el("img", {
      src: proj.image, alt: "Screenshot of " + proj.title,
      width: "800", height: "500", loading: i === 0 ? "eager" : "lazy", decoding: "async",
    });

    var media = img;
    if (proj.screens && proj.screens.length) {
      media = el("button", { type: "button", className: "zoom", "aria-label": "View screenshots of " + proj.title }, [
        img, el("span", { className: "zoom__hint", "aria-hidden": "true", text: "Click to enlarge" }),
      ]);
      media.addEventListener("click", function () { openLightbox(proj, 0); });
    }

    projectsWrap.appendChild(el("article", { className: "project-card reveal" }, [
      el("div", { className: "project-card__media" }, [media]),
      el("div", { className: "project-card__body" }, [
        el("h3", { className: "project-card__title", text: proj.title }),
        proj.role ? el("p", { className: "project-card__role", text: proj.role }) : null,
        el("p", { className: "project-card__outcome", text: proj.outcome }),
        tags,
        actions,
      ]),
    ]));
  });

  // ---------- Case-study dialog ----------
  var dialog = document.getElementById("case-study");
  var lastTrigger = null;
  function openCaseStudy(proj) {
    lastTrigger = document.activeElement;
    var img = document.getElementById("cs-img");
    img.src = proj.detailImage || proj.image;
    img.alt = "Screenshot of " + proj.title;
    document.getElementById("cs-title").textContent = proj.title;
    var role = document.getElementById("cs-role");
    role.textContent = proj.role || "";
    role.hidden = !proj.role;
    var tagList = document.getElementById("cs-tags");
    tagList.replaceChildren.apply(tagList, proj.tags.map(function (t) { return el("li", { text: t }); }));
    document.getElementById("cs-problem").textContent = proj.caseStudy.problem;
    document.getElementById("cs-solution").textContent = proj.caseStudy.solution;
    document.getElementById("cs-result").textContent = proj.caseStudy.result;
    var links = document.getElementById("cs-links");
    links.replaceChildren();
    if (proj.live) links.appendChild(iconLink(proj.live, proj.liveLabel || "Live demo", "external", { className: "btn btn--primary", target: "_blank", rel: "noopener" }));
    if (proj.code) links.appendChild(iconLink(proj.code, proj.backend ? "Frontend code" : "View code", "code", { className: "btn btn--secondary", target: "_blank", rel: "noopener" }));
    if (proj.backend) links.appendChild(iconLink(proj.backend, "Backend code", "code", { className: "btn btn--secondary", target: "_blank", rel: "noopener" }));
    var cta = el("a", { href: "#contact", className: "btn btn--secondary", text: "Start a similar project" });
    cta.addEventListener("click", function () { dialog.close(); });
    links.appendChild(cta);
    currentProject = proj;
    var zoom = document.getElementById("cs-zoom");
    var hasScreens = !!(proj.screens && proj.screens.length);
    zoom.disabled = !hasScreens;
    zoom.style.cursor = hasScreens ? "" : "default";
    zoom.querySelector(".zoom__hint").hidden = !hasScreens;
    dialog.showModal();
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
    document.getElementById("lb-caption").textContent = lbState.proj.title.split(" — ")[0] + " · " + sc.caption;
    document.getElementById("lb-count").textContent = list.length > 1 ? (lbState.i + 1) + " / " + list.length : "";
    lbPrev.disabled = lbState.i === 0;
    lbNext.disabled = lbState.i === list.length - 1;
    lbPrev.hidden = lbNext.hidden = list.length < 2;
    lbStage.scrollTop = 0;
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
    if (e.key === "ArrowRight") { e.preventDefault(); showScreen(lbState.i + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); showScreen(lbState.i - 1); }
  });
  lb.addEventListener("close", function () { if (lbState.trigger) lbState.trigger.focus(); });
  document.getElementById("cs-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { if (lastTrigger) lastTrigger.focus(); });

  // ---------- Services ----------
  var servicesWrap = document.getElementById("services-list");
  C.services.forEach(function (s, i) {
    var icon = el("div", { className: "service__icon" });
    icon.innerHTML = SERVICE_ICONS[i % SERVICE_ICONS.length];
    servicesWrap.appendChild(el("article", { className: "service reveal" }, [
      icon, el("h3", { text: s.title }), el("p", { text: s.text }),
    ]));
  });

  // ---------- About ----------
  var avatar = document.getElementById("avatar");
  if (p.photo) {
    avatar.appendChild(el("img", { src: p.photo, alt: "", width: "320", height: "320", loading: "lazy" }));
  } else {
    avatar.textContent = p.name.split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2);
  }
  var bio = document.getElementById("bio");
  C.about.bio.forEach(function (t) { bio.appendChild(el("p", { text: t })); });
  var stats = document.getElementById("stats");
  C.about.stats.forEach(function (s) {
    stats.appendChild(el("div", {}, [el("dt", { text: s.label }), el("dd", { text: s.value })]));
  });
  var skills = document.getElementById("skills");
  C.about.skills.forEach(function (s) { skills.appendChild(el("li", { text: s })); });
  var resume = document.getElementById("resume-link");
  if (p.resume) resume.href = p.resume; else resume.hidden = true;

  // ---------- Testimonials (hidden when empty) ----------
  if (C.testimonials && C.testimonials.length) {
    document.getElementById("testimonials").hidden = false;
    var tWrap = document.getElementById("testimonials-list");
    C.testimonials.forEach(function (t) {
      var cap = el("figcaption", {}, [el("strong", { text: t.name }), document.createTextNode(t.role || "")]);
      tWrap.appendChild(el("figure", { className: "testimonial reveal" }, [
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

  // ---------- Reveal on scroll ----------
  var revealed = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    revealed.forEach(function (n) { io.observe(n); });
  } else {
    revealed.forEach(function (n) { n.classList.add("is-visible"); });
  }
})();
