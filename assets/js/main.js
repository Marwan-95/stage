/* =====================================================================
   Studio Lumière — interactions
   Chaque bloc vérifie que ses éléments existent : le même fichier sert
   à toutes les pages.
   ===================================================================== */
(() => {
  "use strict";

  // Adresse qui reçoit les demandes de devis (formulaire de contact)
  const CONTACT_EMAIL = "contact@studio-lumiere.fr";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Image indisponible : fond de remplacement ---------- */
  const markBroken = (img) => img.parentElement && img.parentElement.classList.add("img-fallback");
  $$("img").forEach((img) => {
    if (img.loading !== "lazy" && img.complete && img.naturalWidth === 0 && img.getAttribute("src")) markBroken(img);
    img.addEventListener("error", () => markBroken(img));
  });

  /* ---------- En-tête et menu mobile ---------- */
  const header = $("#header");
  const burger = $("#burger");
  const nav = $("#nav");

  if (header && !header.classList.contains("header--paper")) {
    const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (burger && nav) {
    const setMenu = (open) => {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      nav.classList.toggle("is-open", open);
      header.classList.toggle("menu-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };
    burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ---------- Héros « lecteur » ---------- */
  const player = $("#player");
  if (player) {
    const slides = $$(".player__slide", player);
    const words = $$(".player__swap span", player);
    const chapters = $$(".chapter", player);
    const pauseBtn = $("#playerPause");
    const timecode = $("#timecode");
    const DURATION = 6000;
    let current = 0;
    let timer = null;
    let startedAt = performance.now();
    let elapsedBeforePause = 0;
    let paused = reducedMotion;

    // Une vidéo locale (assets/videos/hero-*.mp4) remplace la photo si elle existe.
    const loadVideo = (slide) => {
      const src = slide.dataset.video;
      if (!src || slide.dataset.loaded) return;
      slide.dataset.loaded = "1";
      const video = document.createElement("video");
      Object.assign(video, { muted: true, loop: true, playsInline: true, preload: "auto" });
      video.setAttribute("aria-hidden", "true");
      video.addEventListener("loadeddata", () => {
        video.style.cssText = "position:absolute;inset:0";
        slide.appendChild(video);
        if (slide.classList.contains("is-active")) video.play().catch(() => {});
      }, { once: true });
      video.src = src;
    };

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const active = i === current;
        s.classList.toggle("is-active", active);
        const v = $("video", s);
        if (v) active ? v.play().catch(() => {}) : v.pause();
      });
      words.forEach((w, i) => w.classList.toggle("is-active", i === current));
      chapters.forEach((c, i) => {
        c.classList.toggle("is-active", i === current);
        c.classList.toggle("is-done", i < current);
        c.setAttribute("aria-selected", String(i === current));
        // relance l'animation de la barre
        const bar = $("i", c);
        bar.style.animation = "none";
        void bar.offsetWidth;
        bar.style.animation = "";
      });
      loadVideo(slides[current]);
      loadVideo(slides[(current + 1) % slides.length]);
      elapsedBeforePause = 0;
      startedAt = performance.now();
      schedule();
    };

    const schedule = () => {
      clearTimeout(timer);
      if (paused) return;
      timer = setTimeout(() => show(current + 1), DURATION - elapsedBeforePause);
    };

    const setPaused = (value) => {
      if (value === paused) return;
      paused = value;
      player.classList.toggle("is-paused", paused);
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.setAttribute("aria-label", paused ? "Reprendre le défilement" : "Mettre le défilement en pause");
      $("path", pauseBtn).setAttribute("d", paused ? "M7 4v16l13-8z" : "M6 4h4v16H6zM14 4h4v16h-4z");
      if (paused) {
        elapsedBeforePause += performance.now() - startedAt;
        clearTimeout(timer);
        $$("video", player).forEach((v) => v.pause());
      } else {
        startedAt = performance.now();
        const v = $("video", slides[current]);
        if (v) v.play().catch(() => {});
        schedule();
      }
    };

    // Timecode façon caméra : HH:MM:SS:images (25 i/s)
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      const run = paused ? elapsedBeforePause : elapsedBeforePause + performance.now() - startedAt;
      const total = current * DURATION + Math.min(run, DURATION);
      const s = Math.floor(total / 1000);
      timecode.textContent = `00:${pad(Math.floor(s / 60))}:${pad(s % 60)}:${pad(Math.floor((total % 1000) / 40))}`;
      requestAnimationFrame(tick);
    };

    chapters.forEach((c, i) => c.style.setProperty("--dur", `${DURATION}ms`));
    chapters.forEach((c, i) => c.addEventListener("click", () => show(i)));
    pauseBtn.addEventListener("click", () => setPaused(!paused));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && !paused) {
        setPaused(true);
        player.dataset.autoPaused = "1";
      } else if (!document.hidden && player.dataset.autoPaused) {
        delete player.dataset.autoPaused;
        setPaused(false);
      }
    });

    if (reducedMotion) {
      player.classList.add("is-paused");
      pauseBtn.setAttribute("aria-pressed", "true");
      $("path", pauseBtn).setAttribute("d", "M7 4v16l13-8z");
    }
    show(0);
    requestAnimationFrame(tick);
  }

  /* ---------- Aperçu au survol de la liste des services ---------- */
  const preview = $("#preview");
  if (preview && window.matchMedia("(hover: hover) and (min-width: 861px)").matches) {
    const img = $("img", preview);
    let x = 0, y = 0, cx = 0, cy = 0, raf = null;
    const follow = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      preview.style.left = `${cx}px`;
      preview.style.top = `${cy}px`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(follow) : null;
    };
    $$("#index a").forEach((a) => {
      a.addEventListener("mouseenter", (e) => {
        img.src = a.dataset.preview;
        cx = x = e.clientX + 170;
        cy = y = e.clientY;
        preview.classList.add("is-on");
      });
      a.addEventListener("mousemove", (e) => {
        x = e.clientX + 170;
        y = e.clientY;
        if (!raf) raf = requestAnimationFrame(follow);
      });
      a.addEventListener("mouseleave", () => preview.classList.remove("is-on"));
    });
  }

  /* ---------- Bande de film ---------- */
  const strip = $("#strip");
  if (strip) {
    const step = () => {
      const frame = $(".frame", strip);
      return frame ? frame.getBoundingClientRect().width + 22 : 400;
    };
    $("#stripPrev").addEventListener("click", () => strip.scrollBy({ left: -step(), behavior: "smooth" }));
    $("#stripNext").addEventListener("click", () => strip.scrollBy({ left: step(), behavior: "smooth" }));
  }

  /* ---------- Showreel et chapitres ---------- */
  const reel = $("#reel");
  if (reel) {
    const screen = $("#reelScreen");
    const playBtn = $("#reelPlay");
    const chapterBtns = $$(".reel__list button");
    const source = $("source", reel);

    const unavailable = () => {
      $("span", playBtn).textContent = "Showreel bientôt disponible";
      playBtn.disabled = true;
      chapterBtns.forEach((b) => (b.disabled = true));
    };
    if (source) source.addEventListener("error", unavailable);
    reel.addEventListener("error", unavailable);

    playBtn.addEventListener("click", () => reel.play().catch(unavailable));
    reel.addEventListener("play", () => {
      screen.classList.add("is-playing");
      reel.controls = true;
    });
    chapterBtns.forEach((b) =>
      b.addEventListener("click", () => {
        const t = Number(b.dataset.time);
        const go = () => {
          reel.currentTime = t;
          reel.play().catch(unavailable);
        };
        reel.readyState >= 1 ? go() : (reel.load(), reel.addEventListener("loadedmetadata", go, { once: true }));
      })
    );
    reel.addEventListener("timeupdate", () => {
      let idx = 0;
      chapterBtns.forEach((b, i) => { if (reel.currentTime >= Number(b.dataset.time)) idx = i; });
      chapterBtns.forEach((b, i) => b.classList.toggle("is-current", i === idx));
    });
  }

  /* ---------- Sous-navigation de la page services ---------- */
  const subLinks = $$(".subnav a");
  if (subLinks.length) {
    const map = new Map(subLinks.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        subLinks.forEach((a) => a.classList.remove("is-current"));
        const link = map.get(e.target.id);
        if (link) link.classList.add("is-current");
      }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Visionneuse (galerie mariage) ---------- */
  const lightbox = $("#lightbox");
  if (lightbox) {
    const items = $$("[data-lightbox]");
    const lbImg = $("img", lightbox);
    const counter = $("#lbCount");
    let index = 0;
    let opener = null;

    const render = () => {
      const img = $("img", items[index]);
      lbImg.src = img.currentSrc.replace(/w=\d+/, "w=1800");
      lbImg.alt = img.alt;
      counter.textContent = `${index + 1} / ${items.length}`;
    };
    const open = (i) => {
      index = i;
      opener = document.activeElement;
      render();
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      $("#lbClose").focus();
    };
    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (opener) opener.focus();
    };
    const move = (d) => { index = (index + d + items.length) % items.length; render(); };

    items.forEach((b, i) => b.addEventListener("click", () => open(i)));
    $("#lbClose").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", () => move(-1));
    $("#lbNext").addEventListener("click", () => move(1));
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    });
  }

  /* ---------- Formulaire de devis ---------- */
  const form = $("#quoteForm");
  if (form) {
    const status = $("#formStatus");
    const weddingFields = $("#weddingFields");
    const projectInputs = $$('input[name="projet"]', form);

    const syncWedding = () => {
      const isWedding = form.projet.value === "Mariage";
      weddingFields.classList.toggle("is-hidden", !isWedding);
      $$("input, select", weddingFields).forEach((f) => (f.required = isWedding && f.dataset.req === "1"));
    };
    projectInputs.forEach((i) => i.addEventListener("change", syncWedding));

    // Pré-remplissage depuis un lien : contact.html?projet=Mariage&pack=Prestige
    const params = new URLSearchParams(location.search);
    const projet = params.get("projet");
    if (projet) {
      const match = projectInputs.find((i) => i.value.toLowerCase() === projet.toLowerCase());
      if (match) match.checked = true;
    }
    const pack = params.get("pack");
    if (pack && form.pack) form.pack.value = pack;
    syncWedding();

    const showError = (container, message) => {
      container.classList.add("has-error");
      let err = $(".error", container);
      if (!err) {
        err = document.createElement("p");
        err.className = "error";
        err.id = `${container.dataset.name || Math.random().toString(36).slice(2)}-err`;
        container.appendChild(err);
      }
      err.textContent = message;
      const input = $("input, textarea, select", container);
      if (input) input.setAttribute("aria-describedby", err.id);
    };
    const clearErrors = () => {
      $$(".has-error", form).forEach((c) => c.classList.remove("has-error"));
      $$(".error", form).forEach((e) => e.remove());
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();
      let firstInvalid = null;
      const fail = (container, msg, focusEl) => {
        showError(container, msg);
        if (!firstInvalid) firstInvalid = focusEl;
      };

      if (!form.projet.value) fail($("#projetSet"), "Choisissez le type de projet.", projectInputs[0]);
      if (!form.nom.value.trim()) fail(form.nom.closest(".field"), "Indiquez votre nom.", form.nom);
      if (!form.email.validity.valid) fail(form.email.closest(".field"), "Indiquez une adresse e-mail valide, par exemple nom@exemple.fr.", form.email);
      if (form.projet.value === "Mariage" && !form.date.value) fail(form.date.closest(".field"), "Indiquez la date du mariage, même approximative.", form.date);
      if (form.message.value.trim().length < 10) fail(form.message.closest(".field"), "Décrivez votre projet en quelques mots.", form.message);

      if (firstInvalid) {
        status.textContent = "Certains champs sont à compléter.";
        firstInvalid.focus();
        return;
      }

      const d = new FormData(form);
      const lines = [
        `Projet : ${d.get("projet")}`,
        d.get("projet") === "Mariage" ? `Date : ${d.get("date")} | Lieu : ${d.get("lieu") || "à préciser"} | Pack : ${d.get("pack") || "à définir"}` : null,
        `Budget : ${d.get("budget") || "non précisé"}`,
        `Nom : ${d.get("nom")}`,
        `E-mail : ${d.get("email")}`,
        `Téléphone : ${d.get("tel") || "non précisé"}`,
        "",
        d.get("message"),
      ].filter((l) => l !== null);
      const subject = `Demande de devis : ${d.get("projet")}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      status.textContent = "Votre messagerie s'ouvre avec la demande prête à envoyer. Réponse sous 24 h.";
    });
  }
})();
