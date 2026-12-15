document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }
  document.querySelectorAll("[data-year]").forEach(node => node.textContent = new Date().getFullYear());
  const form = document.getElementById("contact-form");
  const notice = document.getElementById("form-notice");
  if (form && notice) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      notice.textContent = "Merci ! Le formulaire est correctement rempli. L'envoi n'est pas encore activé : LUMIKO doit d'abord être relié à une adresse de réception ou à un service de formulaire.";
      notice.classList.add("notice-highlight");
    });
  }
});