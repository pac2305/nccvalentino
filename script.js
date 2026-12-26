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

  // 360° scroll-driven vehicle turntable
  const turntableScroll = document.getElementById("turntableScroll");
  const turntableCanvas = document.getElementById("turntableCanvas");
  const turntableAngle = document.getElementById("turntableAngle");
  const turntableProgress = document.getElementById("turntableProgress");

  if (turntableScroll && turntableCanvas) {
    const ctx = turntableCanvas.getContext("2d");
    const totalFrames = 71;
    const frameSrc = (i) =>
      `assets/turntable/frame-${String(i + 1).padStart(3, "0")}.webp`;
    const frames = new Array(totalFrames);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let currentFrame = -1;
    let desiredFrame = 0;
    let ticking = false;

    const labelForDegrees = (deg) => {
      if (deg < 45 || deg >= 315) return "Fronte";
      if (deg < 135) return "Lato guida";
      if (deg < 225) return "Retro";
      return "Lato passeggero";
    };

    const drawFrame = (index) => {
      const clamped = Math.max(0, Math.min(totalFrames - 1, index));
      const img = frames[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = turntableCanvas.width;
      const ch = turntableCanvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      currentFrame = clamped;
    };

    const updateFromScroll = () => {
      ticking = false;
      if (reducedMotion) return;

      const rect = turntableScroll.getBoundingClientRect();
      const stickyOffset = 88;
      const scrollable = Math.max(1, turntableScroll.offsetHeight - window.innerHeight + stickyOffset);
      const scrolled = Math.max(0, Math.min(scrollable, stickyOffset - rect.top));
      const progress = scrolled / scrollable;
      const targetIndex = Math.round(progress * (totalFrames - 1));
      const degrees = Math.round(progress * 360);
      desiredFrame = targetIndex;

      if (turntableProgress) {
        turntableProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (turntableAngle) {
        turntableAngle.textContent = `${degrees}° · ${labelForDegrees(degrees)}`;
      }
      if (targetIndex !== currentFrame) {
        drawFrame(targetIndex);
      }
    };

    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateFromScroll);
      }
    };

    // Preload first frame immediately, then the rest
    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(i);
      img.onload = () => {
        if (i === desiredFrame || (i === 0 && currentFrame === -1)) {
          drawFrame(i);
          if (i === 0) updateFromScroll();
        }
      };
      frames[i] = img;
    }

    if (!reducedMotion) {
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate, { passive: true });
    }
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
