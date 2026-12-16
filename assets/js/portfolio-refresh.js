(() => {
  "use strict";

  document.documentElement.classList.add("js");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".scroll-progress");
  const menuButton = document.querySelector(".menu-toggle");
  const themeButton = document.querySelector(".theme-toggle");
  const nav = document.querySelector(".site-nav");
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = [...document.querySelectorAll("main section[id]")];
  const revealItems = [...document.querySelectorAll(".reveal")];
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const projectCards = [...document.querySelectorAll(".project-card")];
  const moreButton = document.querySelector(".projects-more");
  const t = value => window.portfolioI18n?.t(value) || value;
  const hero = document.querySelector(".hero");
  const portraitCard = document.querySelector(".hero-portrait");
  document.querySelector("[data-print-cv]")?.addEventListener("click", () => window.print());

  const copyEmail = document.querySelector(".copy-email");
  if (copyEmail) {
    const address = document.getElementById("contact-email-address");
    const label = copyEmail.querySelector("span");
    const icon = copyEmail.querySelector("i");
    let feedbackTimer;
    const resetCopyLabel = () => {
      clearTimeout(feedbackTimer);
      label.textContent = t("Copy email");
      icon.className = "bi bi-clipboard";
    };
    copyEmail.hidden = false;
    copyEmail.addEventListener("click", async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
        copied = true;
      } catch {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try { copied = document.execCommand("copy"); } catch { /* Leave the address selected for manual copying. */ }
        if (copied) selection.removeAllRanges();
      }
      clearTimeout(feedbackTimer);
      label.textContent = t(copied ? "Copied" : "Select and copy the address");
      icon.className = copied ? "bi bi-check2" : "bi bi-clipboard";
      feedbackTimer = setTimeout(resetCopyLabel, copied ? 2200 : 6000);
    });
    document.addEventListener("portfolio:language", resetCopyLabel);
  }

  const demoButton = document.querySelector(".demo-play");
  if (demoButton) {
    const video = demoButton.parentElement.querySelector("video");
    demoButton.hidden = false;
    video.controls = false;
    video.tabIndex = -1;
    demoButton.addEventListener("click", () => {
      demoButton.hidden = true;
      video.controls = true;
      video.tabIndex = 0;
      video.focus({ preventScroll: true });
      video.play().catch(() => { /* The native controls remain available for retry. */ });
    });
  }

  if (hero && portraitCard) {
    const rocketArt = portraitCard.querySelector(".portrait-rocket-art");
    const rocketShip = rocketArt?.querySelector(".rocket-ship");
    const uprightFace = rocketArt?.querySelector(".rocket-face-upright");
    const sun = hero.querySelector(".sky-sun");
    let aimFrame = 0;
    const aimRocket = () => {
      aimFrame = 0;
      if (!rocketArt || !rocketShip || !uprightFace || !sun) return;
      const art = portraitCard.getBoundingClientRect();
      if (!art.width) return;
      const target = sun.getBoundingClientRect();
      const centerX = art.left + art.width * 230 / 460;
      const centerY = art.top + art.height * 270 / 560;
      const targetX = target.left + target.width / 2;
      const targetY = target.top + target.height / 2;
      const angle = Math.max(0, Math.min(78,
        Math.atan2(targetX - centerX, centerY - targetY) * 180 / Math.PI
      ));
      // Keep clearance for the outline and the rocket's hover and floating motion.
      const pixelsPerUnit = art.width / rocketArt.viewBox.baseVal.width;
      const noseDistance = 191 * pixelsPerUnit;
      const targetDistance = Math.hypot(targetX - centerX, targetY - centerY);
      const clearance = targetDistance - sun.offsetWidth / 2 - noseDistance;
      const retreat = Math.max(0, 40 - clearance) / pixelsPerUnit;
      rocketShip.setAttribute("transform", `translate(230 270) rotate(${angle.toFixed(2)}) translate(0 ${retreat.toFixed(2)})`);
      uprightFace.setAttribute("transform", `rotate(${-angle.toFixed(2)} 0 -30)`);
    };
    const scheduleRocketAim = () => {
      if (!aimFrame) aimFrame = window.requestAnimationFrame(aimRocket);
    };
    scheduleRocketAim();
    window.addEventListener("resize", scheduleRocketAim, { passive: true });
    document.addEventListener("portfolio:language", scheduleRocketAim);
    document.fonts?.ready.then(scheduleRocketAim);

    let skyFrame = 0;
    let cardFrame = 0;
    let skyX = 0, skyY = 0, cardX = 0, cardY = 0;
    const clamp = value => Math.max(0, Math.min(1, value));

    hero.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) return;
      skyX = event.clientX;
      skyY = event.clientY;
      if (skyFrame) return;
      skyFrame = window.requestAnimationFrame(() => {
        skyFrame = 0;
        const rect = hero.getBoundingClientRect();
        const x = clamp((skyX - rect.left) / rect.width) - .5;
        const y = clamp((skyY - rect.top) / rect.height) - .5;
        hero.style.setProperty("--sky-x", `${(-x * 12).toFixed(1)}px`);
        hero.style.setProperty("--sky-y", `${(-y * 8).toFixed(1)}px`);
      });
    });
    hero.addEventListener("pointerleave", () => {
      if (skyFrame) window.cancelAnimationFrame(skyFrame);
      skyFrame = 0;
      hero.style.removeProperty("--sky-x");
      hero.style.removeProperty("--sky-y");
    });

    portraitCard.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) return;
      cardX = event.clientX;
      cardY = event.clientY;
      if (cardFrame) return;
      cardFrame = window.requestAnimationFrame(() => {
        cardFrame = 0;
        const rect = portraitCard.getBoundingClientRect();
        const x = clamp((cardX - rect.left) / rect.width);
        const y = clamp((cardY - rect.top) / rect.height);
        portraitCard.style.setProperty("--tilt-x", `${((.5 - y) * 5).toFixed(2)}deg`);
        portraitCard.style.setProperty("--tilt-y", `${((x - .5) * 5).toFixed(2)}deg`);
      });
    });
    portraitCard.addEventListener("pointerleave", () => {
      if (cardFrame) window.cancelAnimationFrame(cardFrame);
      cardFrame = 0;
      for (const property of ["--tilt-x", "--tilt-y"]) portraitCard.style.removeProperty(property);
    });
  }

  const applyTheme = theme => {
    const dark = theme === "dark";
    document.documentElement.dataset.theme = theme;
    const label = dark ? t("Switch to light mode") : t("Switch to dark mode");
    themeButton.setAttribute("aria-label", label);
    themeButton.setAttribute("title", label);
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.querySelector("span").textContent = dark ? t("Light mode") : t("Dark mode");
    themeButton.querySelector("i").className = dark ? "bi bi-sun" : "bi bi-moon-stars";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#101d2a" : "#f8fafc";
  };
  applyTheme(document.documentElement.dataset.theme || "light");
  themeButton.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch (_) { /* Theme still works for this page. */ }
  });
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  systemTheme.addEventListener("change", event => {
    let saved;
    try { saved = localStorage.getItem("portfolio-theme"); } catch (_) { /* Use system preference. */ }
    if (saved !== "dark" && saved !== "light") applyTheme(event.matches ? "dark" : "light");
  });

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", t("Open navigation"));
  };

  menuButton.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", t(open ? "Close navigation" : "Open navigation"));
  });
  navLinks.forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("pointerdown", event => {
    if (document.body.classList.contains("menu-open") && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });

  const backToTop = document.querySelector(".back-to-top");
  backToTop?.addEventListener("click", () => {
    header.querySelector(".brand").focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });

  let ticking = false;
  const updateScroll = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.width = Math.min(100, window.scrollY / maxScroll * 100) + "%";
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (backToTop) backToTop.hidden = window.scrollY <= Math.min(400, maxScroll / 2);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }, { passive: true });
  updateScroll();

  document.getElementById("year").textContent = new Date().getFullYear();

  if ("IntersectionObserver" in window) {
    if (!reducedMotion.matches && revealItems.length) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        let delay = 0;
        for (const entry of entries) {
          const item = entry.target;
          const isProject = item.classList.contains("project-card");
          if (!entry.isIntersecting) {
            if (isProject) item.classList.remove("is-visible");
            continue;
          }
          if (isProject && entry.intersectionRatio < 0.15) continue;
          item.style.setProperty("--reveal-delay", delay + "ms");
          item.classList.add("is-visible");
          if (!isProject) observer.unobserve(item);
          delay = Math.min(delay + 65, 130);
        }
      }, { threshold: [0, 0.15] });
      revealItems.forEach(item => revealObserver.observe(item));
      document.documentElement.classList.add("scroll-reveals");
    }

    const workTimeline = document.querySelector(".work-timeline");
    if (workTimeline) {
      const rocket = workTimeline.querySelector(".timeline-rocket");
      const jobs = workTimeline.querySelectorAll(".timeline-item");
      let inView = false;
      let flight;
      const updateFlight = () => {
        if (!inView || reducedMotion.matches) {
          flight?.cancel();
          flight = null;
          return;
        }
        if (flight || !rocket.animate) return;

        // Each launch follows the part of the rail the visitor is now reading.
        const top = Math.max(jobs[0].getBoundingClientRect().top, header.getBoundingClientRect().bottom + 8);
        const bottom = Math.min(jobs[jobs.length - 1].getBoundingClientRect().top + 10, window.innerHeight - 16);
        const origin = workTimeline.getBoundingClientRect().top + workTimeline.clientTop;
        const start = bottom - rocket.clientHeight - origin;
        const end = top - origin;
        if (start - end < 72) return;

        flight = rocket.animate([
          { transform: `translateY(${start}px)`, opacity: 0 },
          { opacity: 1, offset: .12 },
          { opacity: 1, offset: .83 },
          { transform: `translateY(${end}px)`, opacity: 0 }
        ], { duration: 2200, endDelay: 1200, easing: "ease-in-out" });
        flight.onfinish = event => {
          if (event.target !== flight) return;
          flight = null;
          updateFlight();
        };
      };
      const flightObserver = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        updateFlight();
      }, { rootMargin: "-84px 0px -16px 0px", threshold: [0, .05, .15, .3, .5, .75, 1] });
      reducedMotion.addEventListener("change", updateFlight);
      flightObserver.observe(workTimeline);
    }

    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle("is-current", link.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => activeObserver.observe(section));
  }

  let activeFilter = "all";
  let expanded = false;
  const moreProjectCount = projectCards.filter(card => card.classList.contains("project-card--more")).length;
  const renderProjects = animate => {
    if (moreButton) {
      moreButton.hidden = activeFilter !== "all" || moreProjectCount === 0;
      moreButton.setAttribute("aria-expanded", String(expanded));
      moreButton.querySelector("span").textContent = expanded
        ? t("Show fewer projects")
        : t("Explore {count} more projects").replace("{count}", moreProjectCount);
      moreButton.querySelector("i").className = expanded ? "bi bi-chevron-up" : "bi bi-chevron-down";
    }
    projectCards.forEach((card, index) => {
      const visible = activeFilter === "all"
        ? (expanded || !card.classList.contains("project-card--more"))
        : card.dataset.category === activeFilter;
      card.hidden = !visible;
      if (visible && animate && card.classList.contains("is-visible") && !reducedMotion.matches && card.animate) {
        card.animate(
          [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 380, delay: Math.min(index, 5) * 35, easing: "ease-out" }
        );
      }
    });
  };
  renderProjects(false);

  filterButtons.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProjects(true);
  }));
  moreButton?.addEventListener("click", () => {
    expanded = !expanded;
    renderProjects(expanded);
  });
  document.addEventListener("portfolio:language", () => {
    applyTheme(document.documentElement.dataset.theme || "light");
    menuButton.setAttribute("aria-label", t(document.body.classList.contains("menu-open") ? "Close navigation" : "Open navigation"));
    renderProjects(false);
  });

})();
