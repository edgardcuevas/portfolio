(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var navToggle = document.getElementById("navToggle");
  var navPanel = document.getElementById("navMenu");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var sections = navLinks
    .map(function (link) {
      var target = link.getAttribute("href");
      return target ? document.querySelector(target) : null;
    })
    .filter(Boolean);

  var mobileQuery = window.matchMedia("(max-width: 960px)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var isEnglish = document.documentElement.lang === "en";

  var menuLabelOpen = navToggle ? navToggle.getAttribute("aria-label") : "";
  var menuLabelClose = isEnglish
    ? "Close navigation menu"
    : "Cerrar menú de navegación";

  /* ------------------------------------------
     Header state and active navigation
  ------------------------------------------ */
  function setScrolled() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  function updateActiveSection() {
    if (!sections.length || !navLinks.length) return;

    var offset = (header ? header.offsetHeight : 0) + 90;
    var currentId = sections[0].id;

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= offset) {
        currentId = section.id;
      }
    });

    var atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;

    if (atBottom) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + currentId;
      link.classList.toggle("is-active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  var ticking = false;

  function onScroll() {
    if (ticking) return;

    window.requestAnimationFrame(function () {
      setScrolled();
      updateActiveSection();
      ticking = false;
    });

    ticking = true;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.addEventListener("load", onScroll);
  window.addEventListener("pageshow", onScroll);
  window.addEventListener("hashchange", function () {
    window.setTimeout(updateActiveSection, 0);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      setScrolled();
      updateActiveSection();
    });
  }

  setScrolled();
  updateActiveSection();
  window.setTimeout(updateActiveSection, 250);

  /* ------------------------------------------
     Mobile navigation
  ------------------------------------------ */
  function isMenuOpen() {
    return navPanel ? navPanel.classList.contains("is-open") : false;
  }

  function setMenu(open, options) {
    if (!navPanel || !navToggle) return;

    var settings = options || {};

    navPanel.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute(
      "aria-label",
      open ? menuLabelClose : menuLabelOpen
    );
    document.body.classList.toggle("nav-open", open && mobileQuery.matches);

    if (open) {
      navPanel.removeAttribute("inert");
      navPanel.setAttribute("aria-hidden", "false");
    } else {
      if (mobileQuery.matches) {
        navPanel.setAttribute("inert", "");
        navPanel.setAttribute("aria-hidden", "true");
      } else {
        navPanel.removeAttribute("inert");
        navPanel.removeAttribute("aria-hidden");
      }

      if (settings.focusToggle) {
        navToggle.focus();
      }
    }
  }

  function syncMenuToViewport() {
    if (!navPanel || !navToggle) return;

    if (mobileQuery.matches) {
      if (!isMenuOpen()) {
        navPanel.setAttribute("inert", "");
        navPanel.setAttribute("aria-hidden", "true");
      }
    } else {
      navPanel.classList.remove("is-open");
      navPanel.removeAttribute("inert");
      navPanel.removeAttribute("aria-hidden");
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", menuLabelOpen);
    }
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = !isMenuOpen();
      setMenu(open, { focusToggle: !open });
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (mobileQuery.matches && isMenuOpen()) {
        var target = document.querySelector(link.getAttribute("href"));
        if (target) {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
        setMenu(false);
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (!isMenuOpen()) return;
    if (!navPanel || !navToggle) return;

    if (!navPanel.contains(event.target) && !navToggle.contains(event.target)) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false, { focusToggle: true });
    }
  });

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", syncMenuToViewport);
  } else if (typeof mobileQuery.addListener === "function") {
    mobileQuery.addListener(syncMenuToViewport);
  }

  syncMenuToViewport();

  /* ------------------------------------------
     Reveal on scroll
  ------------------------------------------ */
  var revealTargets = Array.prototype.slice.call(
    document.querySelectorAll(".reveal")
  );

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (element) {
      element.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealTargets.forEach(function (element) {
      revealObserver.observe(element);
    });
    document.documentElement.classList.add("js");
  }

  /* ------------------------------------------
     Footer year
  ------------------------------------------ */
  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });
})();
