(() => {
  // Mobile menu toggle
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    const closeNav = (returnFocus = false) => {
      if (!siteNav.classList.contains("is-open")) return;
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Apri menu");
      if (returnFocus) navToggle.focus();
    };

    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeNav(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav(true);
    });

    document.addEventListener("click", (event) => {
      if (
        siteNav.classList.contains("is-open") &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNav(false);
      }
    });
  }

  // 360° scroll-driven vehicle turntable
  const turntableScroll = document.getElementById("turntableScroll");
  const turntableCanvas = document.getElementById("turntableCanvas");
  const turntableAngle = document.getElementById("turntableAngle");
  const turntableProgress = document.getElementById("turntableProgress");
  const turntableHint = document.getElementById("turntableHint");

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
    let preloadedAll = false;

    const labelForDegrees = (deg) => {
      const normalized = ((deg % 360) + 360) % 360;
      if (normalized < 45 || normalized >= 315) return "Fronte";
      if (normalized < 135) return "Lato guida";
      if (normalized < 225) return "Retro";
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

    const updateHud = (progress) => {
      const degrees = Math.round(progress * 360);
      if (turntableProgress) {
        turntableProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (turntableAngle) {
        turntableAngle.textContent = `${degrees}° · ${labelForDegrees(degrees)}`;
      }
    };

    const loadFrame = (i) => {
      if (frames[i]) return;
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(i);
      img.onload = () => {
        if (i === desiredFrame || (i === 0 && currentFrame === -1)) {
          drawFrame(i);
          if (i === 0 && !reducedMotion) updateFromScroll();
        }
      };
      frames[i] = img;
    };

    const preloadRest = () => {
      if (preloadedAll) return;
      preloadedAll = true;
      for (let i = 1; i < totalFrames; i++) {
        loadFrame(i);
      }
    };

    const setFrameIndex = (index) => {
      preloadRest();
      const wrapped = ((index % totalFrames) + totalFrames) % totalFrames;
      desiredFrame = wrapped;
      const progress = wrapped / (totalFrames - 1);
      updateHud(progress);
      if (wrapped !== currentFrame) {
        drawFrame(wrapped);
      }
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
      desiredFrame = targetIndex;

      updateHud(progress);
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

    if (turntableHint && reducedMotion) {
      turntableHint.textContent = "Usa ← → per ruotare";
    }

    // Load first frame immediately, defer remaining frames until near viewport
    loadFrame(0);

    if (!reducedMotion) {
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              preloadRest();
              observer.disconnect();
            }
          },
          { rootMargin: "300px 0px" }
        );
        observer.observe(turntableScroll);
      } else {
        preloadRest();
      }
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate, { passive: true });
    }

    // Keyboard rotation support
    turntableCanvas.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 6 : 2;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setFrameIndex(desiredFrame + step);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setFrameIndex(desiredFrame - step);
      } else if (event.key === "Home") {
        event.preventDefault();
        setFrameIndex(0);
      } else if (event.key === "End") {
        event.preventDefault();
        setFrameIndex(totalFrames - 1);
      }
    });
  }

  // Quick booking request -> WhatsApp or mailto
  const form = document.getElementById("bookingForm");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const feedback = document.getElementById("formFeedback");

  const requiredFields = [
    { key: "nome", label: "Nome" },
    { key: "partenza", label: "Partenza" },
    { key: "destinazione", label: "Destinazione" },
  ];

  const clearInvalid = (field) => {
    field.removeAttribute("aria-invalid");
  };

  const renderFeedback = (text, options = {}) => {
    if (!feedback) return;
    feedback.classList.toggle("is-error", Boolean(options.error));
    feedback.textContent = text;

    if (options.linkHref && options.linkLabel && options.message) {
      const actions = document.createElement("div");
      actions.className = "form-feedback-actions";

      const directLink = document.createElement("a");
      directLink.className = "form-feedback-link";
      directLink.href = options.linkHref;
      directLink.textContent = options.linkLabel;
      if (options.external) {
        directLink.target = "_blank";
        directLink.rel = "noopener noreferrer";
      }

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "form-feedback-copy";
      copyBtn.textContent = "Copia messaggio";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(options.message);
          copyBtn.textContent = "Messaggio copiato";
        } catch {
          copyBtn.textContent = "Copia non riuscita";
        }
      });

      actions.append(directLink, copyBtn);
      feedback.append(actions);
    }
  };

  const buildMessage = () => {
    const missing = [];
    let firstInvalid = null;

    requiredFields.forEach(({ key, label }) => {
      const field = form[key];
      const valid = Boolean(field && field.value.trim());
      if (!valid) {
        field?.setAttribute("aria-invalid", "true");
        missing.push(label);
        if (!firstInvalid) firstInvalid = field;
      } else {
        clearInvalid(field);
      }
    });

    if (missing.length > 0) {
      renderFeedback(`Compila i campi obbligatori: ${missing.join(", ")}.`, { error: true });
      firstInvalid?.focus();
      return null;
    }

    const nome = form.nome.value.trim();
    const passeggeri = form.passeggeri.value;
    const partenza = form.partenza.value.trim();
    const destinazione = form.destinazione.value.trim();
    const data = form.data.value;
    const ora = form.ora.value;
    const note = form.note.value.trim();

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
    const dateInput = form.data;
    if (dateInput) {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const dd = String(now.getDate()).padStart(2, "0");
      dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    requiredFields.forEach(({ key }) => {
      form[key]?.addEventListener("input", (event) => {
        if (event.target.value.trim()) {
          clearInvalid(event.target);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = buildMessage();
      if (!message) return;

      const url = `https://wa.me/393499466093?text=${encodeURIComponent(message)}`;
      const popup = window.open(url, "_blank", "noopener,noreferrer");
      const status = popup
        ? "WhatsApp aperto con la richiesta precompilata. La prenotazione non è confermata finché Giovanni non risponde."
        : "Apertura automatica bloccata dal browser. Usa il link qui sotto o copia il messaggio. La prenotazione non è confermata finché Giovanni non risponde.";

      renderFeedback(status, {
        error: !popup,
        linkHref: url,
        linkLabel: "Apri WhatsApp",
        external: true,
        message,
      });
    });

    sendEmailBtn?.addEventListener("click", () => {
      const message = buildMessage();
      if (!message) return;

      const subject = encodeURIComponent("Richiesta trasferimento NCC Valentino");
      const body = encodeURIComponent(message);
      const url = `mailto:nccvalentino@gmail.com?subject=${subject}&body=${body}`;
      renderFeedback(
        "Richiesta pronta per il tuo client e-mail. Se non si apre, usa il link qui sotto o copia il messaggio. La prenotazione non è confermata finché Giovanni non risponde.",
        {
          linkHref: url,
          linkLabel: "Apri client e-mail",
          message,
        }
      );
      window.location.href = url;
    });
  }
})();
