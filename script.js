document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation"); document.body.classList.remove("nav-open");
    }));
  }

  const header = document.querySelector(".site-header");
  const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 24);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add("visible"));

  const tabs = document.querySelectorAll(".menu-tab");
  const dishes = document.querySelectorAll(".menu-item");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active")); tab.classList.add("active");
    const filter = tab.dataset.filter;
    dishes.forEach(dish => dish.hidden = filter !== "all" && dish.dataset.category !== filter);
  }));

  const dateInput = document.querySelector('input[name="date"]');
  if (dateInput) {
    const today = new Date(); const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
    dateInput.min = localDate;
  }

  function demoForm(formId, messageId, successText) {
    const form = document.getElementById(formId), message = document.getElementById(messageId);
    if (!form || !message) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      message.textContent = successText;
      message.classList.add("show");
      form.reset();
    });
  }
  demoForm("booking-form", "booking-message", "Thank you. This is a demo request; connect a booking service before using it for real reservations.");
  demoForm("contact-form", "contact-message", "Thank you for your message. This demo form is not connected to an inbox yet.");
});