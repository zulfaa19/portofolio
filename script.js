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
})();
