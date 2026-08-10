/* ============================================================
   HAPPY BIRTHDAY — MAIN APPLICATION LOGIC
   ------------------------------------------------------------
   All interactions are wired up here. This file consumes the
   centralized `birthdayConfig` (js/config.js).
   ============================================================ */

(function () {
  "use strict";

  /* ============================================================
     HELPERS
     ============================================================ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function createEl(tag, className, html) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (html !== undefined) el.innerHTML = html;
    return el;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = String(str);
    return div.innerHTML;
  }

  function showToast(message, duration = 2800) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = "block";
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.style.display = "none";
    }, duration);
  }

  /* ============================================================
     CONFIG SHORTCUTS
     ============================================================ */
const cfg = window.birthdayConfig || {};
  const person = cfg.name || "NAME";

  /* ============================================================
     CONFETTI SYSTEM (Canvas Confetti, light wrapper)
     ============================================================ */
  function fireConfetti(options = {}) {
    if (reducedMotion || typeof confetti !== "function") return;
    const defaults = { particleCount: 200, spread: 90, origin: { y: 0.6 }, colors: ["#ff4d6d", "#ff758f", "#fff", "#ffd60a"], zIndex: 2600 };
    confetti(Object.assign({}, defaults, options));
  }

  function fireBigCelebration() {
    if (reducedMotion || typeof confetti !== "function") return;
    const duration = 3 * 1000;
    const end = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2600 };
    function randomInRange(min, max) { return Math.random() * (max - min) + min; }
    const interval = setInterval(function () {
      const timeLeft = end - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  }

  /* ============================================================
     HEART RAIN
     ============================================================ */
  function spawnHeart() {
    const heart = createEl("div", "heart-icon");
    heart.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    heart.style.left = Math.random() * 95 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6500);
  }

  function startHeartRain(interval = 300) {
    stopHeartRain();
    window._heartRain = setInterval(spawnHeart, interval);
  }
  function stopHeartRain() {
    if (window._heartRain) clearInterval(window._heartRain);
    window._heartRain = null;
  }

  /* ============================================================
     NATIVE TYPING ANIMATION
     ============================================================ */
  function typeText(el, text, speed = 45, onComplete) {
    if (!el) return;
    el.textContent = "";
    let i = 0;
    const cursor = createEl("span", "typed-cursor");
    cursor.textContent = "|";
    el.appendChild(cursor);
    const interval = setInterval(() => {
      if (i < text.length) {
        cursor.insertAdjacentText("beforebegin", text[i]);
        i++;
      } else {
        clearInterval(interval);
        cursor.remove();
        if (onComplete) onComplete();
      }
    }, speed);
  }

  /* ============================================================
     STAGGERED TITLE ANIMATION
     ============================================================ */
  function buildAnimatedTitle() {
    const rows = $$(".text-row");
    rows.forEach((row) => {
      const word = row.dataset.word || row.textContent.trim();
      row.textContent = "";
      let delay = parseFloat(row.dataset.delay || "0");
      word.split("").forEach((ch) => {
        const span = document.createElement("span");
        span.textContent = ch;
        span.style.setProperty("--t", delay + "s");
        row.appendChild(span);
        delay += 0.1;
      });
    });
  }

  /* ============================================================
     BIRTHDAY COUNTDOWN
     ============================================================ */
  function getNextBirthday(dateStr) {
    const today = new Date();
    const [y, m, d] = dateStr.split("-").map(Number);
    let next = new Date(today.getFullYear(), m - 1, d);
    if (next.getTime() < today.getTime()) {
      next = new Date(today.getFullYear() + 1, m - 1, d);
    }
    return next;
  }

  function isTodayBirthday(dateStr) {
    const today = new Date();
    const [y, m, d] = dateStr.split("-").map(Number);
    return today.getDate() === d && today.getMonth() === m - 1;
  }

  function updateCountdown() {
    const boxes = { d: $("#count-days"), h: $("#count-hours"), m: $("#count-minutes"), s: $("#count-seconds") };
    const messageEl = $("#countdown-message");
    if (!boxes.d || !cfg.birthday || cfg.birthday === "YYYY-MM-DD") {
      if (messageEl) messageEl.textContent = "Set your birthday in js/config.js";
      return;
    }
    const today = new Date();
    const next = getNextBirthday(cfg.birthday);

    if (isTodayBirthday(cfg.birthday)) {
      if (messageEl) messageEl.innerHTML = cfg.countdown.todayText || "🎉 TODAY IS YOUR SPECIAL DAY 🎉";
      ["d", "h", "m", "s"].forEach((k) => { if (boxes[k]) boxes[k].textContent = "00"; });
      return;
    }

    const diff = next - today;
    const seconds = Math.floor(diff / 1000);
    const data = {
      d: Math.floor(seconds / 86400),
      h: Math.floor((seconds % 86400) / 3600),
      m: Math.floor((seconds % 3600) / 60),
      s: seconds % 60
    };
    ["d", "h", "m", "s"].forEach((k) => {
      if (boxes[k]) boxes[k].textContent = String(data[k]).padStart(2, "0");
    });
    if (messageEl) messageEl.textContent = cfg.countdown.eventText || "Days until your birthday";
  }

  /* ============================================================
     INTRO / HEART SEQUENCE
     ============================================================ */
  function initIntro() {
    const heartBtn = $("#heart-btn");
    const introMsgs = $("#intro-messages");
    const track = $("#intro-track");
    const nextBtn = $("#intro-next");
    if (!heartBtn || !introMsgs) return;

    let currentSlide = 0;
    const slides = cfg.intro.messages || [];

    // Build slides
    slides.forEach((s) => {
      const slide = createEl("div", "intro-slide");
      const img = createEl("img");
      img.src = s.sticker;
      img.alt = s.text;
      img.loading = "lazy";
      const span = createEl("span");
      span.textContent = s.text;
      slide.appendChild(img);
      slide.appendChild(span);
      track.appendChild(slide);
    });

    const total = slides.length;

    function goToSlide(i) {
      currentSlide = (i + total) % total;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      if (nextBtn) {
        nextBtn.textContent = currentSlide === total - 1 ? "💌 Open Gift" : "Swipe ➡️";
      }
    }

    heartBtn.addEventListener("click", () => {
      fireConfetti();
      heartBtn.closest(".intro-card")?.querySelector(".intro-hint")?.remove();
      heartBtn.style.display = "none";
      $(".intro-sticker")?.classList.add("hidden-intro");
      if (nextBtn) nextBtn.style.display = "inline-flex";
      introMsgs.classList.add("show");
      playMusic(); // User interaction — safe to attempt audio
      goToSlide(0);
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (currentSlide === total - 1) {
          openGiftSequence();
        } else {
          goToSlide(currentSlide + 1);
        }
      });
    }
  }

  /* ============================================================
     MUSIC PLAYER
     ============================================================ */
  const audio = new Audio();
  audio.loop = true;
  audio.preload = "none";

  function initMusicPlayer() {
    const player = $("#music-player");
    if (!player || !cfg.music.enabled) {
      if (player) player.style.display = "none";
      return;
    }
    const toggle = $("#music-toggle");
    const title = $("#music-title");
    const time = $("#music-time");
    const progress = $("#music-progress");
    const progressFill = $("#music-progress-fill");
    const volume = $("#music-volume");
    const volumeFill = $("#music-volume-fill");
    const prev = $("#music-prev");
    const next = $("#music-next");

    if (cfg.music.src) audio.src = cfg.music.src;
    if (title) title.textContent = cfg.music.title || "Birthday Melody";

    audio.addEventListener("error", () => {
      // Music file missing — do not break the site.
      if (toggle) {
        toggle.innerHTML = '<i class="fa-solid fa-music"></i>';
        toggle.classList.remove("playing");
      }
    });

    function togglePlay() {
      if (audio.paused) {
        audio.play().then(() => {
          if (toggle) {
            toggle.innerHTML = '<i class="fa-solid fa-pause"></i>';
            toggle.classList.add("playing");
          }
        }).catch(() => {
          showToast("Tap again to play music 🎵");
        });
      } else {
        audio.pause();
        if (toggle) {
          toggle.innerHTML = '<i class="fa-solid fa-play"></i>';
          toggle.classList.remove("playing");
        }
      }
    }

    toggle.addEventListener("click", togglePlay);

    audio.addEventListener("timeupdate", () => {
      if (audio.duration) {
        const pct = (audio.currentTime / audio.duration) * 100;
        if (progressFill) progressFill.style.width = pct + "%";
        if (time) {
          const m = Math.floor(audio.currentTime / 60);
          const s = Math.floor(audio.currentTime % 60);
          time.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
        }
      }
    });

    if (progress) {
      progress.addEventListener("click", (e) => {
        const rect = progress.getBoundingClientRect();
        const pct = (e.clientX - rect.left) / rect.width;
        if (audio.duration) audio.currentTime = pct * audio.duration;
      });
    }
    if (volume) {
      volume.addEventListener("click", (e) => {
        const rect = volume.getBoundingClientRect();
        const pct = (e.clientX - rect.left) / rect.width;
        audio.volume = Math.max(0, Math.min(1, pct));
        if (volumeFill) volumeFill.style.width = (audio.volume * 100) + "%";
      });
    }
    if (prev && next) {
      // Single-track player: prev restarts, next does nothing special.
      prev.addEventListener("click", () => { audio.currentTime = 0; });
      next.addEventListener("click", () => { audio.currentTime = 0; });
    }
  }

  function playMusic() {
    if (!cfg.music.enabled) return;
    if (audio.paused) {
      audio.play().then(() => {
        const toggle = $("#music-toggle");
        if (toggle) {
          toggle.innerHTML = '<i class="fa-solid fa-pause"></i>';
          toggle.classList.add("playing");
        }
      }).catch(() => {});
    }
  }

  /* ============================================================
     MODALS (Letter)
     ============================================================ */
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add("open");
    requestAnimationFrame(() => {
      const border = $(".letter-border", modalEl) || $(".modal-content", modalEl);
      if (border) border.classList.add("active");
    });
  }
  function closeModal(modalEl) {
    if (!modalEl) return;
    const border = $(".letter-border", modalEl) || $(".modal-content", modalEl);
    if (border) border.classList.remove("active");
    setTimeout(() => modalEl.classList.remove("open"), 400);
  }

  function initLetterModal() {
    const modal = $("#letter-modal");
    if (!modal) return;
    $("#btn-letter")?.addEventListener("click", () => {
      fireConfetti();
      const titleEl = $(".modal-title", modal);
      const textEl = $(".modal-letter", modal);
      titleEl.textContent = cfg.letter.title || "For My Special One";
      openModal(modal);
      setTimeout(() => {
        typeText(textEl, cfg.letter.text || "", 45);
      }, 600);
    });
    $(".modal-close", modal)?.addEventListener("click", () => closeModal(modal));
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(modal); });
  }

  /* ============================================================
     GIFT / SURPRISE
     ============================================================ */
  function initGift() {
    const giftBtn = $("#gift-btn");
    const giftBox = $("#gift-box");
    const giftReveal = $("#gift-reveal");
    if (!giftBtn || !giftBox || !giftReveal) return;

    $("#gift-title").textContent = cfg.surprise.messageTitle || "My Love 💕";
    $("#gift-text").textContent = cfg.surprise.messageText || "";

    giftBtn.addEventListener("click", () => {
      giftBtn.style.display = "none";
      giftBox.style.display = "block";
      giftBox.classList.add("gift-bounce");
      setTimeout(() => {
        giftBox.classList.add("open");
        setTimeout(() => {
          giftReveal.classList.add("show");
          fireConfetti();
          playMusic();
        }, 800);
      }, 400);
    });
  }

function openGiftSequence() {
    const sec = $("#surprise");
    if (sec) sec.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    const giftBtn = $("#gift-btn");
    if (giftBtn && giftBtn.style.display !== "none") {
      giftBtn.click();
    } else {
      // Gift already opened — still reveal if not yet revealed
      const reveal = $("#gift-reveal");
      if (reveal && !reveal.classList.contains("show")) reveal.classList.add("show");
    }
  }

  /* ============================================================
     3D CAKE + CANDLE
     ============================================================ */
  function initCake() {
    const flame = $("#flame");
    const cakeSection = $("#cake");
    const wishEl = $("#cake-wish");
    const instr = $("#cake-instruction");
    if (!flame) return;

    flame.addEventListener("click", (e) => {
      e.preventDefault();
      flame.style.display = "none";
      // Cinematic darkness
      cakeSection.classList.add("cinematic");
      cakeSection.querySelector(".section-title").style.opacity = "0.2";
      cakeSection.querySelector(".section-subtitle").style.opacity = "0.2";
      if (instr) instr.textContent = "Making a wish...";
      const cake = $(".cake-3d", cakeSection);
      if (cake) cake.style.filter = "brightness(0.1)";

      setTimeout(() => {
        cakeSection.classList.remove("cinematic");
        cakeSection.classList.add("party-neon");
        if (cake) cake.style.filter = "brightness(1.1) drop-shadow(0 0 15px rgba(255,0,110,0.5))";
        if (wishEl) {
          wishEl.style.display = "block";
          typeText(wishEl, cfg.cake.wishText || "May all your wishes come true! ✨", 60);
        }
        if (instr) instr.textContent = "✨ Wish granted! ✨";
        fireConfetti();
      }, 1500);
    });
  }

  /* ============================================================
     SCRATCH CARD
     ============================================================ */
  function initScratch() {
    const container = $("#scratch-container");
    if (!container) return;
    const canvas = $("#scratch-canvas");
    const ctx = canvas.getContext("2d");
    const secret = $(".scratch-secret", container);
    const instruction = $(".scratch-instruction", container);

    $("#scratch-title").textContent = cfg.scratch.title || "Your Surprise 🎁";
    $("#scratch-reveal-title").textContent = cfg.surprise.messageTitle || "My Love 💕";
    $("#scratch-reveal-text").textContent = cfg.surprise.messageText || "";

    function sizeCanvas() {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, "#D4AF37");
      gradient.addColorStop(0.5, "#FFDF73");
      gradient.addColorStop(1, "#AA7700");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.font = "bold 22px Poppins, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✨ SCRATCH ME ✨", canvas.width / 2, canvas.height / 2 + 8);
    }
    sizeCanvas();
    window.addEventListener("resize", () => {
      if (!secret.classList.contains("pop")) sizeCanvas();
    });

    let isDrawing = false;
    let isRevealed = false;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);
      return { x: clientX - rect.left, y: clientY - rect.top };
    }
    function scratch(e) {
      if (!isDrawing || isRevealed) return;
      e.preventDefault();
      const pos = getPos(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 25, 0, 2 * Math.PI);
      ctx.fill();
    }
    function checkReveal() {
      if (isRevealed) return;
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let transparent = 0;
      for (let i = 3; i < data.data.length; i += 4) {
        if (data.data[i] === 0) transparent++;
      }
      const pct = (transparent / (canvas.width * canvas.height)) * 100;
      if (pct > 45) {
        isRevealed = true;
        canvas.style.transition = "opacity 0.5s";
        canvas.style.opacity = "0";
        setTimeout(() => canvas.style.display = "none", 500);
        setTimeout(() => {
          secret.classList.add("pop");
          if (instruction) instruction.textContent = cfg.scratch.revealed || "Yay! You found it! 🎉";
          fireConfetti({ particleCount: 100, spread: 60, origin: { y: 0.7 }, zIndex: 2600 });
        }, 250);
      }
    }

    canvas.addEventListener("mousedown", (e) => { e.preventDefault(); isDrawing = true; });
    canvas.addEventListener("touchstart", (e) => { e.preventDefault(); isDrawing = true; }, { passive: false });
    canvas.addEventListener("mousemove", scratch);
    canvas.addEventListener("touchmove", scratch, { passive: false });
    canvas.addEventListener("mouseup", () => { isDrawing = false; checkReveal(); });
    canvas.addEventListener("touchend", () => { isDrawing = false; checkReveal(); });
  }

  /* ============================================================
     GALLERY + LIGHTBOX
     ============================================================ */
  function initGallery() {
    const grid = $("#gallery-grid");
    if (!grid) return;
    const items = cfg.memories || [];
    if (items.length === 0) return;

items.forEach((mem, idx) => {
      const item = createEl("div", "gallery-item reveal");
      item.dataset.index = idx;
      const img = createEl("img");
      img.src = mem.image;
      img.alt = mem.title || "Memory";
      img.loading = "lazy";
      const caption = createEl("div", "gallery-caption");
      const h4 = createEl("h4");
      h4.textContent = mem.title || "";
      const p = createEl("p");
      p.textContent = mem.description || "";
      caption.appendChild(h4);
      caption.appendChild(p);
      item.appendChild(img);
      item.appendChild(caption);
      item.addEventListener("click", () => openLightbox(idx));
      grid.appendChild(item);
    });
  }

  function initLightbox() {
    const lb = $("#lightbox");
    if (!lb) return;
    const img = $("#lightbox-img");
    const cap = $("#lightbox-caption");
    let current = 0;

    function show(i) {
      const items = cfg.memories || [];
      if (items.length === 0) return;
      current = (i + items.length) % items.length;
      img.src = items[current].image;
      cap.textContent = items[current].title || "";
      lb.classList.add("open");
    }

    window._openLightbox = show;
    $("#lightbox-close")?.addEventListener("click", () => lb.classList.remove("open"));
    $("#lightbox-prev")?.addEventListener("click", () => show(current - 1));
    $("#lightbox-next")?.addEventListener("click", () => show(current + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  function openLightbox(index) {
    if (window._openLightbox) window._openLightbox(index);
  }

  /* ============================================================
     TIMELINE
     ============================================================ */
  function initTimeline() {
    const timeline = $("#timeline");
    if (!timeline) return;
    (cfg.timeline || []).forEach((item, i) => {
      const el = createEl("div", "timeline-item reveal");
      el.style.transitionDelay = (i * 0.1) + "s";
      const dot = createEl("div", "timeline-dot");
      const card = createEl("div", "timeline-card");
      const img = createEl("img");
      img.src = item.image;
      img.alt = item.title || "";
      img.loading = "lazy";
      const body = createEl("div");
      const date = createEl("div", "timeline-date");
      date.textContent = item.date || "";
      const title = createEl("div", "timeline-title");
      title.textContent = item.title || "";
      const desc = createEl("div", "timeline-desc");
      desc.textContent = item.description || "";
      body.appendChild(date);
      body.appendChild(title);
      body.appendChild(desc);
      card.appendChild(img);
      card.appendChild(body);
      el.appendChild(dot);
      el.appendChild(card);
      timeline.appendChild(el);
    });
  }

  /* ============================================================
     WISHES / MESSAGES
     ============================================================ */
  function initWishes() {
    const grid = $("#wish-grid");
    if (!grid) return;
    (cfg.messages || []).forEach((msg, i) => {
      const card = createEl("div", "wish-card reveal");
      card.style.transitionDelay = (i * 0.12) + "s";
      const icon = createEl("i", "fa-solid fa-heart");
      const h3 = createEl("h3");
      h3.textContent = msg.title || "A Special Wish";
      const p = createEl("p");
      p.textContent = msg.text || "";
      card.appendChild(icon);
      card.appendChild(h3);
      card.appendChild(p);
      grid.appendChild(card);
    });
  }

  /* ============================================================
     FINAL SECTION (celebration + typing + heart rain)
     ============================================================ */
  function initFinal() {
    const finalSection = $("#final");
    if (!finalSection) return;
    $("#final-heading").textContent = cfg.final.heading || "Happy Level Up Day! 🥳";
    $("#final-message").textContent = cfg.final.message || "";
    $("#final-closing").textContent = cfg.final.closing || "Wish You All The Best ✨";

    $("#celebrate-btn")?.addEventListener("click", () => {
      fireBigCelebration();
      startHeartRain(250);
      playMusic();
      setTimeout(() => stopHeartRain(), 6000);
    });
  }

  /* ============================================================
     NAVBAR + SCROLL REVEAL
     ============================================================ */
  function initNav() {
    const navbar = $(".navbar");
    const toggle = $(".nav-toggle");
    const links = $(".nav-links");
    if (!navbar) return;

    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
      // Active link
      const sections = $$("section[id]");
      let currentId = "";
      sections.forEach((sec) => {
        const top = window.scrollY + 80;
        if (sec.offsetTop <= top && sec.offsetTop + sec.offsetHeight > top) currentId = sec.id;
      });
      $$(".nav-links a").forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
      });
    });

    toggle?.addEventListener("click", () => links?.classList.toggle("open"));
    $$(".nav-links a").forEach((a) => {
      a.addEventListener("click", () => links?.classList.remove("open"));
    });
  }

  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$(".reveal").forEach((el) => observer.observe(el));
  }

  /* ============================================================
     FLOATING LOVE NOTES (bubbles)
     ============================================================ */
  function initBubbles() {
    $$(".love-note").forEach((bubble) => {
      bubble.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(bubble.dataset.msg || "Happy Birthday! 🎂");
      });
    });
  }

  /* ============================================================
     BOOTSTRAP
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    buildAnimatedTitle();
    initIntro();
    initMusicPlayer();
    initLetterModal();
    initGift();
    initCake();
    initScratch();
    initGallery();
    initLightbox();
    initTimeline();
    initWishes();
    initFinal();
    initNav();
    initBubbles();
    initScrollReveal();

    // Set dynamic name/date text
    const dateEl = $("#hero-date");
    if (dateEl && cfg.birthday && cfg.birthday !== "YYYY-MM-DD") {
      const [y, m, d] = cfg.birthday.split("-").map(Number);
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      dateEl.textContent = `${months[m - 1]} ${d}`;
    }
    const nameEl = $("#profile-name-text");
    if (nameEl) nameEl.textContent = person;
    const footerEl = $("#footer-text");
    if (footerEl) footerEl.textContent = (cfg.footer || "Made with ❤️ for {name}").replace("{name}", person);
const letterBtn = $("#btn-letter");
    if (letterBtn && person !== "NAME") {
      letterBtn.innerHTML = `<span>Click here ${escapeHtml(person)}</span> <i class="fa-solid fa-envelope-open-heart"></i>`;
    }

    // Hero "Open Surprise" button scrolls to the surprise section
    $("#btn-gift-scroll")?.addEventListener("click", () => {
      const sec = $("#surprise");
      if (sec) sec.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });

    // Countdown
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Autoplay attempt is intentionally avoided; music starts via user interaction.
  });
})();
