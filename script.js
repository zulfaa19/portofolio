/**
 * Script Utama Portofolio — Isnaini Zulfa Rakhmania
 * Berjalan di halaman Beranda (index.html) dan Proyek (proyek.html).
 * Mengatur binding foto di folder image/, link Heyzine, media sosial,
 * animasi cahaya pada judul, scroll reveal, dan koreografi kolase foto.
 */

(function () {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG || {};

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setImgIfProvided(id, src) {
    const el = document.getElementById(id);
    if (el && src) el.src = src;
  }

  // ------------------------------------------------------------------
  // 1. Hydrate Profile & Hero Info
  // ------------------------------------------------------------------
  function hydrateProfile() {
    const p = cfg.profile || {};
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };

    setText("hero-subtitle", p.heroSubtitle);
    setText("hero-period", p.heroPeriod);
    setText("badge-gpa", p.gpa);
    setText("badge-name", p.name);

    setImgIfProvided("about-photo-img", p.aboutPhoto);
    setImgIfProvided("skills-photo-img", p.skillsPhoto);
    setImgIfProvided("college-blazer-img", p.collegeBlazerPhoto);
  }

  // ------------------------------------------------------------------
  // 1b. Render Desain Carousel (proyek.html)
  // ------------------------------------------------------------------
  function hydrateCarousels() {
    const wrap = document.getElementById("carousel-showcase");
    const data = cfg.carousels;
    if (!wrap || !data) return;

    const renderCards = (items, ratioClass, themeClass) => {
      if (!Array.isArray(items)) return "";
      return items
        .map((item, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          const imgHtml = item.image
            ? `<img class="project-photo-overlay" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title || `Carousel ${num}`)}" loading="lazy" onerror="this.parentElement.classList.add('img-failed'); this.style.display='none'" />`
            : "";
          return `
            <article class="carousel-card">
              <div class="carousel-art ${ratioClass} ${themeClass} ${item.image ? "has-img" : "img-failed"}">
                ${imgHtml}
                <div class="carousel-fallback">
                  <span class="cf-num">${num}</span>
                  <strong class="cf-title">${escapeHtml(item.title || `Slide ${num}`)}</strong>
                  <small class="cf-file">${escapeHtml(item.image || "")}</small>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    };

    const handHtml = data.handMockup
      ? `
        <div class="carousel-hand-mockup">
          <img src="${escapeHtml(data.handMockup)}" alt="Preview Carousel pada Smartphone"
            loading="lazy" onerror="this.parentElement.style.display='none'" />
        </div>
      `
      : "";

    wrap.innerHTML = `
      <div class="carousel-top-grid">
        ${renderCards(data.topRow, "carousel-square", "theme-teal")}
      </div>

      <div class="carousel-bottom-split">
        <div class="carousel-left-grid">
          ${renderCards(data.bottomLeft, "carousel-portrait", "theme-pastel")}
        </div>

        <div class="carousel-right-stack">
          <div class="carousel-right-grid carousel-right-top">
            ${renderCards(data.bottomRightTop, "carousel-square", "theme-emerald")}
          </div>

          <div class="carousel-right-grid carousel-right-bottom">
            ${renderCards(data.bottomRightBottom, "carousel-square", "theme-navy")}
          </div>

          ${handHtml}
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------------
  // 2. Render Infografis & Poster (proyek.html)
  // ------------------------------------------------------------------
  function hydratePosters() {
    const grid = document.getElementById("poster-grid-4");
    if (!grid || !Array.isArray(cfg.posters)) return;

    const fallbackBodies = {
      "art-infografis": `
      `,
      "art-fitri": `
        <span class="art-sub">SELAMAT HARI RAYA</span>
        <h4>IDUL FITRI<br />1447 H</h4>
        <div class="dome-silhouette"></div>
        <span class="art-foot">Mohon Maaf Lahir &amp; Batin</span>
      `,
      "art-ramadan": `
        <h4>MARHABAN<br /><span>YA RAMADAN</span></h4>
        <div class="minaret-silhouette"></div>
        <span class="art-foot">HMD Teknologi Pendidikan</span>
      `,
      "art-eid": `
        <span class="art-script">Eid Mubarak</span>
        <div class="light-dome"></div>
        <strong>1446 H</strong>
      `,
    };

    grid.innerHTML = "";
    cfg.posters.forEach((item) => {
      const card = document.createElement("article");
      card.className = "poster-card";

      const fallbackHtml = fallbackBodies[item.fallbackClass] || fallbackBodies["art-infografis"];
      const imgHtml = item.image
        ? `<img class="project-photo-overlay" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" onerror="this.parentElement.classList.add('img-failed'); this.style.display='none'" />`
        : "";

      card.innerHTML = `
        <div class="poster-art ${escapeHtml(item.fallbackClass || "art-infografis")} ${item.image ? "has-img" : ""}">
          ${imgHtml}
          ${fallbackHtml}
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // ------------------------------------------------------------------
  // 3. Render SE-PEN HMD TEP 2025 (proyek.html)
  // ------------------------------------------------------------------
  function hydrateSepen() {
  const grid = document.getElementById("sepen-grid");
  if (!grid || !Array.isArray(cfg.sepenPosters)) return;

  const bySlot = {};
  cfg.sepenPosters.forEach((p) => {
    bySlot[p.slot] = p;
  });

  const cardMarkup = (item, extraClass, artClass, fallbackInner) => {
    if (!item) return "";
    const imgHtml = item.image
      ? `<img class="project-photo-overlay" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" onerror="this.parentElement.classList.add('img-failed'); this.style.display='none'" />`
      : "";
    return `
      <article class="sepen-card ${extraClass}">
        <div class="sepen-art ${artClass} ${item.image ? "has-img" : ""}">
          ${imgHtml}
          ${fallbackInner}
        </div>
      </article>
    `;
  };

  grid.innerHTML = `
    ${cardMarkup(
      bySlot["tall-1"],
      "sepen-tall-1",
      "art-oprec",
      `<span class="badge-mini">HMD TEP UM 2025</span>
       <h4>OPREC<br />VOLUNTEER</h4>
       <div class="sticky-notes"><span>Divisi Acara</span><span>Divisi PDD</span><span>Divisi Humas</span></div>`
    )}
    ${cardMarkup(
      bySlot["tall-2"],
      "sepen-tall-2",
      "art-livereport",
      `<span class="live-badge">● LIVE REPORT</span>
       <div class="story-cutout">Area Foto Dokumentasi</div>`
    )}
    <div class="sepen-right-stack">
      ${cardMarkup(
        bySlot["wide"],
        "sepen-wide",
        "art-comingsoon",
        `<span class="cs-pill">COMING SOON</span>
         <h4>PENGABDIAN PENDIDIKAN</h4>`
      )}
      <div class="sepen-bottom-pair">
        ${cardMarkup(
          bySlot["pair-1"],
          "",
          "art-donasi",
          `<span class="donasi-tag">OPEN DONASI</span>
           <p>Berbagi Ilmu<br />Menebar Harapan</p>`
        )}
        ${cardMarkup(
          bySlot["pair-2"],
          "",
          "art-main-sepen",
          `<span class="donasi-tag">PENGABDIAN</span>
           <p>PENDIDIKAN<br />2025</p>`
        )}
      </div>
    </div>
  `;
}

  // ------------------------------------------------------------------
  // 4. Render 3D E-Book / E-Modul Cards with Heyzine Links
  // ------------------------------------------------------------------
  function createBookElement(book) {
    const wrap = document.createElement("div");
    wrap.className = "ebook-item";

    const imgOverlay = book.coverImage
      ? `<img class="book-cover-img" src="${escapeHtml(book.coverImage)}" alt="${escapeHtml(book.title)}" loading="lazy" decoding="async" onerror="this.style.display='none'" />`
      : "";

    wrap.innerHTML = `
      <div class="book-3d-wrap">
        <a
          target="_blank"
          rel="noopener noreferrer"
          class="book-3d theme-${escapeHtml(book.theme || "light-blue")}"
          aria-label="Buka ${escapeHtml(book.title)} di Heyzine"
        >
          ${imgOverlay}
          <span class="book-badge">${escapeHtml(book.badge || "E-Modul")}</span>
          <h4 class="book-title">${escapeHtml(book.title)}</h4>
        </a>
      </div>
      <a
        href="${escapeHtml(book.heyzineUrl || "#")}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-heyzine"
      >
        ${escapeHtml(book.buttonText || "Lihat E-Modul")}
        <span aria-hidden="true">↗</span>
      </a>
    `;
    return wrap;
  }

  function hydrateEbooks() {
    const grid = document.getElementById("ebook-grid");
    if (grid && Array.isArray(cfg.ebooks)) {
      grid.innerHTML = "";
      cfg.ebooks.forEach((book) => grid.appendChild(createBookElement(book)));
    }

    const pcSlot = document.getElementById("pc-book-slot");
    const pc = cfg.personalColorTraining;
    if (pcSlot && pc) {
      setImgIfProvided("pc-poster-img", pc.posterImage);
      setImgIfProvided("pc-tablet-img", pc.lmsTabletImage);

      pcSlot.innerHTML = "";
      pcSlot.appendChild(
        createBookElement({
          title: "Modul Pelatihan Personal Color for Smart Styling",
          badge: "MODUL PELATIHAN",
          theme: "personal-color",
          coverImage: pc.ebookCoverImage,
          heyzineUrl: pc.heyzineUrl,
          buttonText: pc.buttonText || "Lihat E-Modul",
        })
      );

      const descEl = document.getElementById("pc-description");
      if (descEl && pc.description) {
        descEl.textContent = pc.description;
      }
    }
  }

  // ------------------------------------------------------------------
  // 5. Render Laptop Mockups (Website, LMS & Media Pembelajaran)
  // ------------------------------------------------------------------
  function hydrateDigitalProjects() {
    const grid = document.getElementById("laptop-grid");
    if (!grid || !Array.isArray(cfg.digitalProjects)) return;

    const screenSnippets = {
      marketing: {
        title: "Mie Lidi — Landing Page",
        box1: "Hero Banner & Brand Story",
        box2: "Katalog Varian Rasa & Order",
      },
      lms: {
        title: "LMS Pembelajaran Digital",
        box1: "Daftar Materi & Modul Interaktif",
        box2: "Kuis Evaluasi & Progress Tracker",
      },
      scratch: {
        title: "Media Pembelajaran Scratch",
        box1: "Blok Logika & Game Edukasi",
        box2: "Simulasi Interaktif Siswa",
      },
      windmill: {
        title: "Ayo Belajar Energi Alternatif",
        box1: "Kincir Angin & Energi Terbarukan",
        box2: "Animasi Materi & Latihan Soal",
      },
    };

    grid.innerHTML = "";
    cfg.digitalProjects.forEach((proj) => {
      const info = screenSnippets[proj.screenType] || screenSnippets.marketing;
      const card = document.createElement("article");
      card.className = "laptop-card";

      const imgOverlay = proj.image
        ? `<img class="project-photo-overlay" src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.label)}" loading="lazy" decoding="async" onerror="this.style.display='none'" />`
        : "";

      card.innerHTML = `
        <div class="laptop-frame">
          <div class="laptop-lid">
            <div class="laptop-screen screen-${escapeHtml(proj.screenType || "marketing")}">
              ${imgOverlay}
              <div class="mock-topbar">
                <span class="mock-dot"></span>
                <span class="mock-dot" style="background:#ffbd44"></span>
                <span class="mock-dot" style="background:#00ca4e"></span>
                <span class="mock-screen-title">${escapeHtml(info.title)}</span>
              </div>
              <div class="mock-body-boxes">
                <div class="mock-box">${escapeHtml(info.box1)}</div>
                <div class="mock-box">${escapeHtml(info.box2)}</div>
              </div>
            </div>
          </div>
          <div class="laptop-base"></div>
        </div>
        <a
         
          target="_blank"
          rel="noopener noreferrer"
          class="btn-heyzine"
        >
          ${escapeHtml(proj.label)}
        </a>
      `;
      grid.appendChild(card);
    });
  }

  // ------------------------------------------------------------------
  // 6. Hydrate KKN Links & Social Links
  // ------------------------------------------------------------------
  function hydrateCollagesAndLinks() {
    const kkn = cfg.kkn || {};

    const ytLink = document.getElementById("kkn-youtube-link");
    const ig1 = document.getElementById("kkn-ig-link-1");

    if (ytLink && kkn.youtubeUrl) ytLink.href = kkn.youtubeUrl;
    if (ig1 && kkn.instagramUrl) ig1.href = kkn.instagramUrl;

    setImgIfProvided("kkn-youtube-img", kkn.youtubeThumb);

    const socials = cfg.socials || {};
    const bindSocial = (id, data, fallbackText) => {
      const el = document.getElementById(id);
      if (!el || !data) return;
      if (data.url) el.href = data.url;
      const lbl = el.querySelector(".social-label");
      if (lbl) lbl.textContent = data.handle || data.address || fallbackText;
    };

    bindSocial("social-instagram", socials.instagram, "@isnainizulfa");
    bindSocial("social-linkedin", socials.linkedin, "Isnaini Zulfa");
    bindSocial("social-email", socials.email, "isnaini.zulfa@gmail.com");
  }

  // ------------------------------------------------------------------
  // 7. Hero Light Sweep Replay Interaction
  // ------------------------------------------------------------------
  function setupHeroLightReplay() {
    const titleWrap = document.querySelector(".hero-title-wrap");
    const anim = document.getElementById("lightSweepAnim");
    if (!titleWrap || !anim || typeof anim.beginElement !== "function") return;

    titleWrap.addEventListener("click", () => {
      anim.beginElement();
    });
  }

  // ------------------------------------------------------------------
  // 8. Scroll Reveal & Choreographed Photo Collage Animations
  // ------------------------------------------------------------------
  function setupScrollAnimations() {
    const targets = document.querySelectorAll(".reveal-group");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // ------------------------------------------------------------------
  // 9. Poster Lightbox Modal (Event Delegation)
  // ------------------------------------------------------------------
  function setupLightbox() {
    const backdrop = document.getElementById("lightbox");
    const preview = document.getElementById("lightbox-preview");
    const titleEl = document.getElementById("lightbox-title");
    const descEl = document.getElementById("lightbox-desc");
    const closeBtn = document.getElementById("lightbox-close");
    if (!backdrop || !preview || !titleEl || !descEl || !closeBtn) return;

    const closeModal = () => {
      backdrop.hidden = true;
      preview.innerHTML = "";
    };

    // document.addEventListener("click", (e) => {
    //   const card = e.target.closest("[data-lightbox-title]");
    //   if (!card) return;
    //   const cloneTarget = card.querySelector(".poster-art, .sepen-art, .pc-poster-art");
    //   preview.innerHTML = cloneTarget ? cloneTarget.outerHTML : "";
    //   titleEl.textContent = card.getAttribute("data-lightbox-title") || "";
    //   descEl.textContent = card.getAttribute("data-lightbox-desc") || "";
    //   backdrop.hidden = false;
    // });

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.hidden) closeModal();
    });
  }

  // ------------------------------------------------------------------
  // 10. Custom Fish Pointer & Water Bubble Trail
  // ------------------------------------------------------------------
  function setupFishWaterCursor() {
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const interactiveSelector =
      'a, button, [role="button"], .hero-title-wrap, .btn-pink-pill, .btn-heyzine, .nav-pill, .social-pill';

    const canvas = document.createElement("canvas");
    canvas.className = "water-trail-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const cursorEl = document.createElement("div");
    cursorEl.className = "fish-cursor";
    cursorEl.setAttribute("aria-hidden", "true");

    const cursorImg = document.createElement("img");
    cursorImg.className = "fish-cursor-img";
    cursorImg.src = "image/cursor.png";
    cursorImg.alt = "";
    cursorImg.draggable = false;
    cursorEl.appendChild(cursorImg);
    document.body.appendChild(cursorEl);

    const enableCustomCursor = () => {
      document.documentElement.classList.add("has-custom-cursor");
    };
    const disableCustomCursor = () => {
      document.documentElement.classList.remove("has-custom-cursor");
      cursorEl.style.display = "none";
    };

    cursorImg.addEventListener("load", enableCustomCursor, { once: true });
    cursorImg.addEventListener("error", disableCustomCursor, { once: true });
    if (cursorImg.complete && cursorImg.naturalWidth > 0) {
      enableCustomCursor();
    }

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    const MAX_BUBBLES = 38;
    const MAX_SPARKLES = 36;
    const ripples = [];
    const bubbles = [];
    const sparkles = [];
    let rafId = 0;
    let lastTime = 0;
    let hasPrev = false;
    let prevX = 0;
    let prevY = 0;
    let rippleDist = 0;
    let bubbleDist = 0;
    let sparkleDist = 0;

    function spawnRipple(x, y, maxRadius, alpha, colorRgb, lineWidth) {
      ripples.push({
        x,
        y,
        r: 4,
        maxR: maxRadius,
        alpha,
        colorRgb,
        lineWidth,
      });
      ensureLoop();
    }

    function spawnBubble(x, y, speedFactor) {
      if (bubbles.length >= MAX_BUBBLES) bubbles.shift();
      const roll = Math.random();
      const tint = roll < 0.34 ? "pink" : roll < 0.68 ? "pearl" : "aqua";
      const radius = 2.0 + Math.random() * (4.0 * (0.78 + 0.22 * speedFactor));
      bubbles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 12,
        r: Math.min(radius, 6.2),
        vx: (Math.random() - 0.5) * 14,
        vy: -(16 + Math.random() * 22),
        wobbleAmp: 6 + Math.random() * 8,
        wobbleFreq: 1.9 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        blinkFreq: 6.0 + Math.random() * 4.5,
        hasStarGlint: Math.random() < 0.7,
        age: 0,
        life: 0.72 + Math.random() * 0.52,
        tint,
      });
    }

    function spawnSparkle(x, y, scaleBoost = 1, burst = false) {
      if (sparkles.length >= MAX_SPARKLES) sparkles.shift();
      const palette = [
        { body: "218, 172, 74", glow: "242, 206, 122", core: "255, 255, 255" }, // champagne gold
        { body: "228, 108, 158", glow: "246, 174, 206", core: "255, 255, 255" }, // rose pearl
        { body: "102, 162, 224", glow: "168, 214, 246", core: "255, 255, 255" }, // ice sapphire
        { body: "54, 152, 104", glow: "152, 220, 186", core: "255, 255, 255" },  // refined emerald
      ];
      const tone = palette[Math.floor(Math.random() * palette.length)];
      const angle = Math.random() * Math.PI * 2;
      const burstSpeed = burst ? 18 + Math.random() * 32 : 4 + Math.random() * 10;
      sparkles.push({
        x: x + (Math.random() - 0.5) * (burst ? 14 : 20),
        y: y + (Math.random() - 0.5) * (burst ? 14 : 18),
        size: (3.4 + Math.random() * 4.4) * scaleBoost,
        vx: Math.cos(angle) * burstSpeed,
        vy: Math.sin(angle) * burstSpeed - (burst ? 6 : 10),
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.9,
        blinkFreq: 6.5 + Math.random() * 5.0,
        phase: Math.random() * Math.PI * 2,
        age: 0,
        life: (burst ? 0.58 : 0.65) + Math.random() * 0.42,
        tone,
      });
    }

    function drawFourPointStar(cx, cy, outerR, rotation) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const nextA = ((i + 1) * Math.PI) / 2;
        const ox = Math.cos(a) * outerR;
        const oy = Math.sin(a) * outerR;
        const nx = Math.cos(nextA) * outerR;
        const ny = Math.sin(nextA) * outerR;
        if (i === 0) ctx.moveTo(ox, oy);
        ctx.quadraticCurveTo(0, 0, nx, ny);
      }
      ctx.closePath();
      ctx.restore();
    }

    function ensureLoop() {
      if (rafId || !ctx) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle refined water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        const remaining = rp.maxR - rp.r;
        rp.r += Math.max(16, remaining * 3.1) * dt;
        const progress = rp.r / rp.maxR;
        const curAlpha = rp.alpha * Math.pow(1 - Math.min(progress, 1), 1.6);
        if (progress >= 1 || curAlpha <= 0.008) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rp.colorRgb}, ${curAlpha.toFixed(3)})`;
        ctx.lineWidth = rp.lineWidth;
        ctx.stroke();

        // Delicate specular highlight arc
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.88, Math.PI * 1.15, Math.PI * 1.58);
        ctx.strokeStyle = `rgba(255, 255, 255, ${(curAlpha * 0.9).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.75, rp.lineWidth * 0.65);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Refined glass-pearl bubbles with gentle blinking glint
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.age += dt;
        if (b.age >= b.life) {
          bubbles.splice(i, 1);
          continue;
        }
        const t = b.age / b.life;
        const alpha = t < 0.16 ? t / 0.16 : Math.pow(1 - (t - 0.16) / 0.84, 1.45);
        const blink = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(b.phase + b.age * b.blinkFreq), 2);
        b.x += (b.vx + Math.sin(b.phase + b.age * b.wobbleFreq) * b.wobbleAmp) * dt;
        b.y += b.vy * dt;
        const r = b.r * (0.86 + 0.18 * Math.sin(Math.min(t * 2, 1) * Math.PI * 0.5));

        const grad = ctx.createRadialGradient(
          b.x - r * 0.32,
          b.y - r * 0.34,
          r * 0.06,
          b.x,
          b.y,
          r
        );
        if (b.tint === "pink") {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.78).toFixed(3)})`);
          grad.addColorStop(0.62, `rgba(252, 212, 232, ${(alpha * 0.16).toFixed(3)})`);
          grad.addColorStop(1, `rgba(238, 166, 200, ${(alpha * 0.36).toFixed(3)})`);
        } else if (b.tint === "pearl") {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.85).toFixed(3)})`);
          grad.addColorStop(0.62, `rgba(255, 248, 224, ${(alpha * 0.16).toFixed(3)})`);
          grad.addColorStop(1, `rgba(228, 206, 160, ${(alpha * 0.34).toFixed(3)})`);
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.8).toFixed(3)})`);
          grad.addColorStop(0.62, `rgba(196, 236, 252, ${(alpha * 0.16).toFixed(3)})`);
          grad.addColorStop(1, `rgba(142, 206, 238, ${(alpha * 0.36).toFixed(3)})`);
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle =
          b.tint === "pink"
            ? `rgba(236, 162, 198, ${(alpha * 0.56).toFixed(3)})`
            : b.tint === "pearl"
              ? `rgba(222, 196, 138, ${(alpha * 0.58).toFixed(3)})`
              : `rgba(130, 196, 232, ${(alpha * 0.56).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        // Crisp upper-left glossy reflection
        ctx.beginPath();
        ctx.arc(b.x - r * 0.34, b.y - r * 0.34, Math.max(0.8, r * 0.2), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * (0.65 + 0.35 * blink)).toFixed(3)})`;
        ctx.fill();

        // Twinkling mini blink star on bubble rim
        if (b.hasStarGlint && r >= 3.2) {
          const sx = b.x - r * 0.42;
          const sy = b.y - r * 0.42;
          const sr = r * (0.38 + 0.34 * blink);
          const glintRgb =
            b.tint === "pink"
              ? "228, 108, 158"
              : b.tint === "pearl"
                ? "218, 172, 74"
                : "102, 162, 224";
          drawFourPointStar(sx, sy, sr, 0);
          ctx.fillStyle = `rgba(${glintRgb}, ${(alpha * blink * 0.85).toFixed(3)})`;
          ctx.fill();
          drawFourPointStar(sx, sy, sr * 0.48, 0);
          ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * blink * 0.98).toFixed(3)})`;
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Formal twinkling 4-point diamond blink sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.age += dt;
        if (sp.age >= sp.life) {
          sparkles.splice(i, 1);
          continue;
        }
        const t = sp.age / sp.life;
        const envelope = Math.sin(t * Math.PI);
        const blinkWave = Math.pow(0.5 + 0.5 * Math.sin(sp.phase + sp.age * sp.blinkFreq), 2.2);
        const blinkPulse = 0.2 + 0.8 * blinkWave;
        const alpha = envelope * blinkPulse;
        const curSize = sp.size * (0.55 + 0.55 * envelope) * (0.72 + 0.28 * blinkPulse);

        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 0.96;
        sp.vy *= 0.96;
        sp.rot += sp.vRot * dt;

        ctx.save();
        // Soft ambient glow behind the blink star
        const halo = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, curSize * 1.55);
        halo.addColorStop(0, `rgba(${sp.tone.glow}, ${(alpha * 0.42).toFixed(3)})`);
        halo.addColorStop(1, `rgba(${sp.tone.glow}, 0)`);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, curSize * 1.55, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();

        // Symmetrical tinted 4-point star for contrast on light and dark backgrounds
        drawFourPointStar(sp.x, sp.y, curSize, sp.rot);
        ctx.fillStyle = `rgba(${sp.tone.body}, ${(alpha * 0.92).toFixed(3)})`;
        ctx.fill();

        // Inner bright pinpoint 4-point highlight
        drawFourPointStar(sp.x, sp.y, curSize * 0.48, sp.rot);
        ctx.fillStyle = `rgba(${sp.tone.core}, ${(alpha * 0.98).toFixed(3)})`;
        ctx.fill();
        ctx.restore();
      }

      if (ripples.length > 0 || bubbles.length > 0 || sparkles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        const x = e.clientX;
        const y = e.clientY;
        cursorEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursorEl.classList.add("is-visible");

        const target = e.target;
        const isInteractive = Boolean(
          target && typeof target.closest === "function" && target.closest(interactiveSelector)
        );
        cursorEl.classList.toggle("is-pointer", isInteractive);

        if (reducedMotion || !ctx) return;

        if (!hasPrev) {
          hasPrev = true;
          prevX = x;
          prevY = y;
          return;
        }

        const dx = x - prevX;
        const dy = y - prevY;
        const dist = Math.hypot(dx, dy);
        prevX = x;
        prevY = y;
        if (dist < 0.5) return;

        const tailX = x + 14;
        const tailY = y + 18;
        const speedFactor = Math.min(dist / 26, 1.5);

        rippleDist += dist;
        if (rippleDist >= 52) {
          rippleDist = 0;
          const isPinkRipple = Math.random() < 0.42;
          spawnRipple(
            tailX,
            tailY,
            20 + Math.random() * 14 + speedFactor * 6,
            0.26,
            isPinkRipple ? "240, 174, 206" : "154, 212, 240",
            0.95
          );
        }

        bubbleDist += dist;
        if (bubbleDist >= 22) {
          bubbleDist = 0;
          const count = Math.random() < 0.4 ? 2 : 1;
          for (let i = 0; i < count; i++) {
            spawnBubble(tailX, tailY, speedFactor);
          }
          ensureLoop();
        }

        sparkleDist += dist;
        if (sparkleDist >= 22) {
          sparkleDist = 0;
          spawnSparkle(tailX, tailY, isInteractive ? 1.15 : 0.95, false);
          ensureLoop();
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "touch") return;
        cursorEl.classList.add("is-pressed");
        if (reducedMotion || !ctx) return;
        const x = e.clientX;
        const y = e.clientY;
        spawnRipple(x, y, 36, 0.38, "154, 212, 240", 1.35);
        spawnRipple(x, y, 22, 0.34, "240, 170, 204", 1.05);
        for (let i = 0; i < 3; i++) {
          spawnBubble(x + 6, y + 8, 0.9);
        }
        for (let i = 0; i < 5; i++) {
          spawnSparkle(x, y, 1.15, true);
        }
        ensureLoop();
      },
      { passive: true }
    );

    const clearPressed = () => cursorEl.classList.remove("is-pressed");
    document.addEventListener("pointerup", clearPressed, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => {
      cursorEl.classList.remove("is-visible");
      hasPrev = false;
    });
    window.addEventListener("blur", () => {
      clearPressed();
      cursorEl.classList.remove("is-visible");
      hasPrev = false;
    });
  }

  // Initialize
  hydrateProfile();
  hydrateCarousels();
  hydratePosters();
  hydrateSepen();
  hydrateEbooks();
  hydrateDigitalProjects();
  hydrateCollagesAndLinks();
  setupHeroLightReplay();
  setupScrollAnimations();
  setupLightbox();
  setupFishWaterCursor();
})();
