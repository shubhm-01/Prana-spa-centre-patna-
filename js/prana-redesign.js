(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("site-header");
    var menuToggle = document.getElementById("menu-toggle");
    var nav = document.getElementById("primary-nav");
    var progressBar = document.getElementById("scroll-progress-bar");
    var year = document.getElementById("current-year");

    if (year) year.textContent = String(new Date().getFullYear());

    function closeMenu() {
      if (!menuToggle || !nav) return;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }

    if (menuToggle && nav) {
      menuToggle.addEventListener("click", function () {
        var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        nav.classList.toggle("is-open", !isOpen);
        document.body.classList.toggle("menu-open", !isOpen);
      });
      nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", closeMenu);
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
      });
    }

    var scrollTicking = false;
    function updateScrollUI() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar) progressBar.style.transform = "scaleX(" + (maxScroll > 0 ? scrollTop / maxScroll : 0) + ")";
      if (header) header.classList.toggle("is-scrolled", scrollTop > 20);
      scrollTicking = false;
    }
    window.addEventListener("scroll", function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    }, { passive: true });
    updateScrollUI();

    var sectionIds = ["home", "about", "treatments", "gallery", "visit"];
    var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var currentId = entry.target.id;
          nav && nav.querySelectorAll(".nav-link").forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === "#" + currentId);
          });
        });
      }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
      sections.forEach(function (section) { sectionObserver.observe(section); });
    }

    var treatmentSelect = document.getElementById("treatment-select");
    document.querySelectorAll(".treatment-select").forEach(function (button) {
      button.addEventListener("click", function () {
        if (treatmentSelect) treatmentSelect.value = button.getAttribute("data-treatment") || "";
        var booking = document.getElementById("booking");
        if (booking) booking.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      });
    });

    var dateField = document.getElementById("preferred-date");
    if (dateField) {
      var now = new Date();
      var localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      dateField.min = localDate;
    }

    var appointmentForm = document.getElementById("appointment-form");
    var formStatus = document.getElementById("form-status");
    if (appointmentForm) {
      appointmentForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!appointmentForm.reportValidity()) return;
        var data = new FormData(appointmentForm);
        var name = String(data.get("name") || "").trim();
        var phone = String(data.get("phone") || "").trim();
        var service = String(data.get("service") || "").trim();
        var preferredDate = String(data.get("preferred_date") || "").trim();
        var message = String(data.get("message") || "").trim();
        var lines = [
          "Hello Prana Spa Centre, I would like to make an appointment enquiry.",
          name ? "Name: " + name : "",
          phone ? "Phone: " + phone : "",
          service ? "Treatment: " + service : "",
          preferredDate ? "Preferred date: " + preferredDate : "",
          message ? "Message: " + message : ""
        ].filter(Boolean);
        var whatsappUrl = "https://wa.me/918210976669?text=" + encodeURIComponent(lines.join("\n"));
        if (formStatus) formStatus.textContent = "Opening WhatsApp with your enquiry. Please send the message there to contact the centre.";
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      });
    }

    var lightbox = document.getElementById("lightbox");
    var lightboxImage = document.getElementById("lightbox-image");
    var lightboxCaption = document.getElementById("lightbox-caption");
    var lightboxClose = document.getElementById("lightbox-close");
    function closeLightbox() {
      if (lightbox && lightbox.open) lightbox.close();
    }
    document.querySelectorAll(".gallery-item").forEach(function (item) {
      item.addEventListener("click", function () {
        if (!lightbox || !lightboxImage || typeof lightbox.showModal !== "function") return;
        lightboxImage.src = item.getAttribute("data-image") || "";
        lightboxImage.alt = item.querySelector("img") ? item.querySelector("img").alt : "Spa imagery";
        if (lightboxCaption) lightboxCaption.textContent = item.getAttribute("data-caption") || "";
        lightbox.showModal();
      });
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
      });
      lightbox.addEventListener("close", function () {
        if (lightboxImage) lightboxImage.src = "";
      });
    }

    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      document.documentElement.classList.add("has-gsap");

      var motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", function () {
        var intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro.from(".hero-kicker", { y: 18, autoAlpha: 0, duration: 0.65 });
        intro.from(".hero-title .title-line > span", { yPercent: 115, autoAlpha: 0, duration: 1.05, stagger: 0.13 }, "-=0.25");
        intro.from(".hero-description, .hero-actions, .hero-notes", { y: 22, autoAlpha: 0, duration: 0.75, stagger: 0.12 }, "-=0.58");
        intro.from(".hero-side", { y: 18, autoAlpha: 0, duration: 0.8 }, "-=0.6");

        gsap.utils.toArray("[data-reveal]").forEach(function (element) {
          gsap.fromTo(element,
            { y: 28, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.82,
              ease: "power2.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true }
            }
          );
        });

        gsap.to(".hero-image img", {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
        });

        gsap.to(".hero-orbit", {
          rotation: 26,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
        });

        gsap.fromTo(".pricing-image img",
          { scale: 1.08 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".pricing-band", start: "top bottom", end: "bottom top", scrub: true }
          }
        );

        gsap.utils.toArray(".approach-card").forEach(function (card, index) {
          gsap.fromTo(card,
            { y: 30, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              delay: index * 0.07,
              ease: "power2.out",
              scrollTrigger: { trigger: ".approach-grid", start: "top 80%", once: true }
            }
          );
        });
      });

      motion.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", function () {
        gsap.to(".about-photo-secondary", {
          y: -28,
          ease: "none",
          scrollTrigger: { trigger: ".about-visual", start: "top bottom", end: "bottom top", scrub: true }
        });
      });
    }
  });
})();