(() => {
  const isEn = document.documentElement.lang.toLowerCase().startsWith("en");
  const assetPrefix = document.body.dataset.assetPrefix || "";
  const DRAFT_KEY = isEn ? "ncc_valentino_draft_en" : "ncc_valentino_draft_it";

  const i18n = isEn
    ? {
        openMenu: "Open menu",
        closeMenu: "Close menu",
        sides: ["Front", "Driver side", "Rear", "Passenger side"],
        hintDefault: "Scroll or drag to rotate 360°",
        hintReduced: "Use ← → or drag to rotate",
        hintLoading: (pct) => `Loading 360° view… ${pct}%`,
        requiredLabels: {
          nome: "Name",
          partenza: "Pick-up",
          destinazione: "Destination",
        },
        fieldRequired: (label) => `Enter ${label}.`,
        pastDate: "Choose today or a future date.",
        pastTime: "Choose a future time for today.",
        missingSummary: (items) => `Please complete required fields: ${items.join(", ")}.`,
        dateErrorSummary: "Check the date and time fields.",
        draftReset: "Fields cleared.",
        copyBtn: "Copy message",
        copiedBtn: "Message copied",
        copyFailBtn: "Select and copy below",
        msgTitle: "NCC Valentino transfer request",
        msgName: "Name",
        msgPassengers: "Passengers",
        msgVehicle: "Vehicle",
        msgLuggage: "Bulky luggage / skis",
        msgLuggageYes: "Yes",
        msgFrom: "Pick-up",
        msgTo: "Destination",
        msgDate: "Date",
        msgTime: "Time",
        msgNotes: "Notes",
        waReady:
          "WhatsApp opened with your pre-filled request. If it did not open, use the link below or copy the message. Your booking is not confirmed until Giovanni replies.",
        waLink: "Open WhatsApp",
        mailSubject: "NCC Valentino transfer request",
        mailReady:
          "Request ready for your email client. If it did not open, use the link below or copy the message. Your booking is not confirmed until Giovanni replies.",
        mailLink: "Open email client",
      }
    : {
        openMenu: "Apri menu",
        closeMenu: "Chiudi menu",
        sides: ["Fronte", "Lato guida", "Retro", "Lato passeggero"],
        hintDefault: "Scorri o trascina per ruotare a 360°",
        hintReduced: "Usa ← → o trascina per ruotare",
        hintLoading: (pct) => `Caricamento vista 360°… ${pct}%`,
        requiredLabels: {
          nome: "Nome",
          partenza: "Partenza",
          destinazione: "Destinazione",
        },
        fieldRequired: (label) => `Inserisci ${label}.`,
        pastDate: "Scegli la data di oggi o una futura.",
        pastTime: "Per oggi indica un orario futuro.",
        missingSummary: (items) => `Compila i campi obbligatori: ${items.join(", ")}.`,
        dateErrorSummary: "Controlla data e orario indicati.",
        draftReset: "Campi azzerati.",
        copyBtn: "Copia messaggio",
        copiedBtn: "Messaggio copiato",
        copyFailBtn: "Seleziona e copia qui sotto",
        msgTitle: "Richiesta trasferimento NCC Valentino",
        msgName: "Nome",
        msgPassengers: "Passeggeri",
        msgVehicle: "Mezzo",
        msgLuggage: "Bagagli voluminosi / sci",
        msgLuggageYes: "Sì",
        msgFrom: "Partenza",
        msgTo: "Destinazione",
        msgDate: "Data",
        msgTime: "Orario",
        msgNotes: "Note",
        waReady:
          "Richiesta pronta su WhatsApp. Se la scheda non si apre, usa il link qui sotto o copia il messaggio. La prenotazione non è confermata finché Giovanni non risponde.",
        waLink: "Apri WhatsApp",
        mailSubject: "Richiesta trasferimento NCC Valentino",
        mailReady:
          "Richiesta pronta per il tuo client e-mail. Se non si apre, usa il link qui sotto o copia il messaggio. La prenotazione non è confermata finché Giovanni non risponde.",
        mailLink: "Apri client e-mail",
      };

  // Mobile menu toggle
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    const closeNav = (returnFocus = false) => {
      if (!siteNav.classList.contains("is-open")) return;
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", i18n.openMenu);
      if (returnFocus) navToggle.focus();
    };

    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? i18n.closeMenu : i18n.openMenu);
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

    const desktopMq = window.matchMedia("(min-width: 721px)");
    const onDesktopChange = (e) => {
      if (e.matches) closeNav(false);
    };
    if (desktopMq.addEventListener) desktopMq.addEventListener("change", onDesktopChange);
  }

  // Active nav scroll spy
  if (siteNav && "IntersectionObserver" in window) {
    const navLinks = Array.from(siteNav.querySelectorAll('a[href^="#"]'));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if (sections.length) {
      const setActive = (id) => {
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${id}`) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };

      const spy = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) setActive(visible[0].target.id);
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  // 360° scroll & drag vehicle turntable
  const fleetShowcase = document.getElementById("fleetShowcase");
  const fleetShowcaseSticky = fleetShowcase?.querySelector(".fleet-showcase-sticky");
  const turntableScroll = document.getElementById("turntableScroll");
  const turntableSticky = turntableScroll?.querySelector(".turntable-sticky");
  const turntableCanvas = document.getElementById("turntableCanvas");
  const turntableAngle = document.getElementById("turntableAngle");
  const turntableProgress = document.getElementById("turntableProgress");
  const turntableHint = document.getElementById("turntableHint");
  const turntableLive = document.getElementById("turntableLive");

  if (turntableScroll && turntableCanvas) {
    const ctx = turntableCanvas.getContext("2d");
    const totalFrames = 71;
    const frameSrc = (i) =>
      `${assetPrefix}assets/turntable/frame-${String(i + 1).padStart(3, "0")}.webp`;
    const frames = new Array(totalFrames);
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = reducedMotionMq.matches;
    let currentFrame = -1;
    let desiredFrame = 0;
    let ticking = false;
    let preloadStarted = false;
    let loadedCount = 0;
    let failedCount = 0;
    let liveTimer = null;
    let dragging = false;
    let dragStartX = 0;
    let dragStartFrame = 0;
    let manualOverride = false;
    let lastScrollY = window.scrollY;

    const labelForDegrees = (deg) => {
      const normalized = ((deg % 360) + 360) % 360;
      if (normalized < 45 || normalized >= 315) return i18n.sides[0];
      if (normalized < 135) return i18n.sides[1];
      if (normalized < 225) return i18n.sides[2];
      return i18n.sides[3];
    };

    const drawFrame = (index) => {
      const clamped = Math.max(0, Math.min(totalFrames - 1, index));
      const img = frames[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) return false;

      const cw = turntableCanvas.width;
      const ch = turntableCanvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      currentFrame = clamped;
      return true;
    };

    const announceAngle = (text) => {
      if (!turntableLive) return;
      clearTimeout(liveTimer);
      liveTimer = setTimeout(() => {
        turntableLive.textContent = text;
      }, 180);
    };

    const updateHud = (progress, announce = false) => {
      const degrees = Math.round(progress * 360);
      const label = `${degrees}° · ${labelForDegrees(degrees)}`;
      if (turntableProgress) {
        turntableProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (turntableAngle) {
        turntableAngle.textContent = label;
      }
      if (announce) announceAngle(label);
    };

    const updateHint = () => {
      if (!turntableHint) return;
      const done = loadedCount + failedCount;
      if (preloadStarted && done < totalFrames && loadedCount > 0) {
        const pct = Math.round((done / totalFrames) * 100);
        turntableHint.textContent = i18n.hintLoading(pct);
      } else {
        turntableHint.textContent = reducedMotion ? i18n.hintReduced : i18n.hintDefault;
      }
    };

    const loadFrame = (i, onDone) => {
      if (frames[i]) {
        onDone?.();
        return;
      }
      const img = new Image();
      img.decoding = "async";
      frames[i] = img;

      img.onload = () => {
        loadedCount++;
        if (i === desiredFrame || (i === 0 && currentFrame === -1)) {
          drawFrame(i);
          if (i === 0 && !reducedMotion) updateFromScroll();
        }
        updateHint();
        onDone?.();
      };

      img.onerror = () => {
        failedCount++;
        frames[i] = null;
        updateHint();
        onDone?.();
      };

      img.src = frameSrc(i);
    };

    // Prioritized stride preload with concurrency cap of 6
    const preloadRest = () => {
      if (preloadStarted) return;
      preloadStarted = true;

      const queue = [];
      const seen = new Set([0]);
      for (let step of [8, 4, 2, 1]) {
        for (let i = step; i < totalFrames; i += step) {
          if (!seen.has(i)) {
            seen.add(i);
            queue.push(i);
          }
        }
      }

      let cursor = 0;
      const maxConcurrent = 6;
      const pump = () => {
        if (cursor >= queue.length) return;
        const idx = queue[cursor++];
        loadFrame(idx, pump);
      };

      for (let c = 0; c < maxConcurrent; c++) pump();
    };

    const setFrameIndex = (index, announce = true) => {
      preloadRest();
      const wrapped = ((index % totalFrames) + totalFrames) % totalFrames;
      desiredFrame = wrapped;
      const progress = wrapped / (totalFrames - 1);
      updateHud(progress, announce);
      if (wrapped !== currentFrame) {
        drawFrame(wrapped);
      }
    };

    const isStickyEl = (el) =>
      Boolean(el) && window.getComputedStyle(el).position === "sticky";

    const getStickyOffset = (el, fallback = 88) => {
      if (!el) return fallback;
      const parsed = parseFloat(window.getComputedStyle(el).top);
      return Number.isFinite(parsed) ? parsed : fallback;
    };

    const updateFromScroll = () => {
      ticking = false;
      if (reducedMotion || dragging) return;

      const currentScrollY = window.scrollY;
      if (manualOverride && Math.abs(currentScrollY - lastScrollY) < 8) {
        return;
      }
      manualOverride = false;
      lastScrollY = currentScrollY;

      let progress;
      if (isStickyEl(turntableSticky)) {
        const rect = turntableScroll.getBoundingClientRect();
        const stickyOffset = getStickyOffset(turntableSticky, 88);
        const scrollable = Math.max(1, turntableScroll.offsetHeight - window.innerHeight + stickyOffset);
        const scrolled = Math.max(0, Math.min(scrollable, stickyOffset - rect.top));
        progress = scrolled / scrollable;
      } else if (isStickyEl(fleetShowcaseSticky) && fleetShowcase) {
        const rect = fleetShowcase.getBoundingClientRect();
        const stickyOffset = getStickyOffset(fleetShowcaseSticky, 200);
        const scrollable = Math.max(1, fleetShowcase.offsetHeight - fleetShowcaseSticky.offsetHeight);
        const scrolled = Math.max(0, Math.min(scrollable, stickyOffset - rect.top));
        progress = scrolled / scrollable;
      } else {
        const rect = turntableScroll.getBoundingClientRect();
        const startY = window.innerHeight * 0.85;
        const endY = Math.min(72, window.innerHeight * 0.12) - rect.height * 0.25;
        const travel = Math.max(1, startY - endY);
        progress = Math.max(0, Math.min(1, (startY - rect.top) / travel));
      }
      const targetIndex = Math.round(progress * (totalFrames - 1));
      desiredFrame = targetIndex;

      updateHud(progress, false);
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

    updateHint();
    loadFrame(0);

    const bindScrollListeners = () => {
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate, { passive: true });
    };

    const unbindScrollListeners = () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };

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
      bindScrollListeners();
    }

    if (reducedMotionMq.addEventListener) {
      reducedMotionMq.addEventListener("change", (e) => {
        reducedMotion = e.matches;
        updateHint();
        if (reducedMotion) {
          unbindScrollListeners();
        } else {
          preloadRest();
          bindScrollListeners();
          updateFromScroll();
        }
      });
    }

    // Pointer / touch drag scrubbing
    turntableCanvas.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      manualOverride = true;
      lastScrollY = window.scrollY;
      dragStartX = event.clientX;
      dragStartFrame = desiredFrame;
      preloadRest();
      turntableCanvas.setPointerCapture?.(event.pointerId);
    });

    turntableCanvas.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const dx = event.clientX - dragStartX;
      const sensitivity = Math.max(4, turntableCanvas.clientWidth / 48);
      const deltaFrames = Math.round(dx / sensitivity);
      setFrameIndex(dragStartFrame + deltaFrames, false);
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      announceAngle(turntableAngle?.textContent || "");
    };
    turntableCanvas.addEventListener("pointerup", endDrag);
    turntableCanvas.addEventListener("pointercancel", endDrag);

    // Keyboard rotation support
    turntableCanvas.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 6 : 2;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        manualOverride = true;
        lastScrollY = window.scrollY;
        setFrameIndex(desiredFrame + step, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        manualOverride = true;
        lastScrollY = window.scrollY;
        setFrameIndex(desiredFrame - step, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        manualOverride = true;
        lastScrollY = window.scrollY;
        setFrameIndex(0, true);
      } else if (event.key === "End") {
        event.preventDefault();
        manualOverride = true;
        lastScrollY = window.scrollY;
        setFrameIndex(totalFrames - 1, true);
      }
    });
  }

  // Quick booking request -> WhatsApp or mailto
  const form = document.getElementById("bookingForm");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const resetBtn = document.getElementById("resetFormBtn");
  const feedback = document.getElementById("formFeedback");

  const requiredKeys = ["nome", "partenza", "destinazione"];

  const setFieldError = (key, message) => {
    const field = form?.[key];
    const errEl = document.getElementById(`err-${key}`);
    if (field) field.setAttribute("aria-invalid", "true");
    if (errEl) errEl.textContent = message;
  };

  const clearFieldError = (key) => {
    const field = form?.[key];
    const errEl = document.getElementById(`err-${key}`);
    if (field) field.removeAttribute("aria-invalid");
    if (errEl) errEl.textContent = "";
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
      copyBtn.textContent = i18n.copyBtn;

      copyBtn.addEventListener("click", async () => {
        try {
          if (!navigator.clipboard?.writeText) throw new Error("no clipboard");
          await navigator.clipboard.writeText(options.message);
          copyBtn.textContent = i18n.copiedBtn;
        } catch {
          copyBtn.textContent = i18n.copyFailBtn;
          let manual = feedback.querySelector(".form-feedback-manual");
          if (!manual) {
            manual = document.createElement("textarea");
            manual.className = "form-feedback-manual";
            manual.readOnly = true;
            manual.rows = 6;
            manual.value = options.message;
            feedback.append(manual);
          }
          manual.focus();
          manual.select();
        }
      });

      actions.append(directLink, copyBtn);
      feedback.append(actions);
    }
  };

  const todayIso = () => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const saveDraft = () => {
    if (!form) return;
    try {
      const data = {
        nome: form.nome.value,
        passeggeri: form.passeggeri.value,
        mezzo: form.mezzo.value,
        bagagli: form.bagagli.checked,
        partenza: form.partenza.value,
        destinazione: form.destinazione.value,
        data: form.data.value,
        ora: form.ora.value,
        note: form.note.value,
      };
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  };

  const loadDraft = () => {
    if (!form) return;
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (typeof data.nome === "string") form.nome.value = data.nome;
      if (typeof data.passeggeri === "string") form.passeggeri.value = data.passeggeri;
      if (typeof data.mezzo === "string") form.mezzo.value = data.mezzo;
      if (typeof data.bagagli === "boolean") form.bagagli.checked = data.bagagli;
      if (typeof data.partenza === "string") form.partenza.value = data.partenza;
      if (typeof data.destinazione === "string") form.destinazione.value = data.destinazione;
      if (typeof data.data === "string") form.data.value = data.data;
      if (typeof data.ora === "string") form.ora.value = data.ora;
      if (typeof data.note === "string") form.note.value = data.note;
    } catch {
      // ignore storage errors
    }
  };

  const buildMessage = () => {
    const missing = [];
    let firstInvalid = null;

    requiredKeys.forEach((key) => {
      const field = form[key];
      const valid = Boolean(field && field.value.trim());
      if (!valid) {
        setFieldError(key, i18n.fieldRequired(i18n.requiredLabels[key]));
        missing.push(i18n.requiredLabels[key]);
        if (!firstInvalid) firstInvalid = field;
      } else {
        clearFieldError(key);
      }
    });

    if (missing.length > 0) {
      renderFeedback(i18n.missingSummary(missing), { error: true });
      firstInvalid?.focus();
      return null;
    }

    const dataVal = form.data.value;
    const oraVal = form.ora.value;
    const today = todayIso();
    let dateInvalid = false;

    clearFieldError("data");
    clearFieldError("ora");

    if (dataVal && dataVal < today) {
      setFieldError("data", i18n.pastDate);
      firstInvalid = form.data;
      dateInvalid = true;
    } else if (dataVal === today && oraVal) {
      const now = new Date();
      const curTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      if (oraVal < curTime) {
        setFieldError("ora", i18n.pastTime);
        firstInvalid = form.ora;
        dateInvalid = true;
      }
    }

    if (dateInvalid) {
      renderFeedback(i18n.dateErrorSummary, { error: true });
      firstInvalid?.focus();
      return null;
    }

    const nome = form.nome.value.trim();
    const passeggeri = form.passeggeri.value;
    const mezzo = form.mezzo.value;
    const bagagli = form.bagagli.checked;
    const partenza = form.partenza.value.trim();
    const destinazione = form.destinazione.value.trim();
    const note = form.note.value.trim();

    const lines = [
      i18n.msgTitle,
      `${i18n.msgName}: ${nome}`,
      `${i18n.msgPassengers}: ${passeggeri}`,
      `${i18n.msgVehicle}: ${mezzo}`,
    ];
    if (bagagli) lines.push(`${i18n.msgLuggage}: ${i18n.msgLuggageYes}`);
    lines.push(`${i18n.msgFrom}: ${partenza}`);
    lines.push(`${i18n.msgTo}: ${destinazione}`);
    if (dataVal) lines.push(`${i18n.msgDate}: ${dataVal}`);
    if (oraVal) lines.push(`${i18n.msgTime}: ${oraVal}`);
    if (note) lines.push(`${i18n.msgNotes}: ${note}`);

    return lines.join("\n");
  };

  if (form) {
    if (form.data) form.data.min = todayIso();
    loadDraft();

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.addEventListener("input", () => {
        if (requiredKeys.includes(el.name) && el.value.trim()) clearFieldError(el.name);
        if (el.name === "data" || el.name === "ora") {
          clearFieldError("data");
          clearFieldError("ora");
        }
        saveDraft();
      });
      el.addEventListener("change", saveDraft);
    });

    // Quick-fill route chips
    document.querySelectorAll(".route-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const from = chip.dataset.from || "";
        const to = chip.dataset.to || "";
        if (form.partenza) {
          form.partenza.value = from;
          clearFieldError("partenza");
        }
        if (form.destinazione) {
          form.destinazione.value = to;
          clearFieldError("destinazione");
        }
        saveDraft();
        form.nome?.focus();
      });
    });

    resetBtn?.addEventListener("click", () => {
      form.reset();
      ["nome", "partenza", "destinazione", "data", "ora"].forEach(clearFieldError);
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        // ignore
      }
      renderFeedback(i18n.draftReset);
      form.nome?.focus();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = buildMessage();
      if (!message) return;

      const url = `https://wa.me/393499466093?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");

      renderFeedback(i18n.waReady, {
        error: false,
        linkHref: url,
        linkLabel: i18n.waLink,
        external: true,
        message,
      });
    });

    sendEmailBtn?.addEventListener("click", () => {
      const message = buildMessage();
      if (!message) return;

      const subject = encodeURIComponent(i18n.mailSubject);
      const body = encodeURIComponent(message);
      const url = `mailto:nccvalentino@gmail.com?subject=${subject}&body=${body}`;
      renderFeedback(i18n.mailReady, {
        linkHref: url,
        linkLabel: i18n.mailLink,
        message,
      });
      window.location.href = url;
    });
  }
})();
