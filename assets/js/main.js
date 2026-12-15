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

      const data = new FormData(form);
      const subject = "Demande d’accompagnement scolaire — LUMIKO";
      const body = [
        "Nouvelle demande depuis le site LUMIKO",
        "",
        "Nom : " + (data.get("nom") || ""),
        "Prénom : " + (data.get("prenom") || ""),
        "Téléphone : " + (data.get("telephone") || "Non renseigné"),
        "E-mail du parent : " + (data.get("email") || ""),
        "Niveau scolaire : " + (data.get("niveau") || ""),
        "Besoin principal : " + (data.get("besoin") || "Non précisé"),
        "",
        "Message :",
        data.get("message") || ""
      ].join("\\n");

      notice.textContent = "Votre application de messagerie va s’ouvrir. Pensez à cliquer sur « Envoyer » pour transmettre la demande.";
      window.location.href = "mailto:kilanbrice@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
});