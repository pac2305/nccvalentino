(() => {
  // Mobile menu toggle
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Apri menu");
      });
    });
  }

  // Lightbox for fleet photos
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImg && lightboxCaption) {
    document.querySelectorAll(".gallery-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        lightboxImg.src = btn.dataset.lightbox || "";
        lightboxImg.alt = btn.dataset.caption || "Foto veicolo NCC Valentino";
        lightboxCaption.textContent = btn.dataset.caption || "";
        lightbox.showModal();
      });
    });

    lightboxClose?.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
  }

  // Quick booking request -> WhatsApp or mailto
  const form = document.getElementById("bookingForm");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const feedback = document.getElementById("formFeedback");

  const buildMessage = () => {
    const nome = form.nome.value.trim();
    const passeggeri = form.passeggeri.value;
    const partenza = form.partenza.value.trim();
    const destinazione = form.destinazione.value.trim();
    const data = form.data.value;
    const ora = form.ora.value;
    const note = form.note.value.trim();

    if (!nome || !partenza || !destinazione) {
      feedback.textContent = "Inserisci almeno nome, partenza e destinazione.";
      return null;
    }

    const lines = [
      "Richiesta trasferimento NCC Valentino",
      `Nome: ${nome}`,
      `Passeggeri: ${passeggeri}`,
      `Partenza: ${partenza}`,
      `Destinazione: ${destinazione}`,
    ];
    if (data) lines.push(`Data: ${data}`);
    if (ora) lines.push(`Orario: ${ora}`);
    if (note) lines.push(`Note: ${note}`);

    return lines.join("\n");
  };

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = buildMessage();
      if (!message) return;

      const url = `https://wa.me/393499466093?text=${encodeURIComponent(message)}`;
      feedback.textContent = "Apertura di WhatsApp con il messaggio precompilato...";
      window.open(url, "_blank", "noopener");
    });

    sendEmailBtn?.addEventListener("click", () => {
      const message = buildMessage();
      if (!message) return;

      const subject = encodeURIComponent("Richiesta trasferimento NCC Valentino");
      const body = encodeURIComponent(message);
      feedback.textContent = "Apertura del client e-mail con la richiesta precompilata...";
      window.location.href = `mailto:nccvalentino@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
