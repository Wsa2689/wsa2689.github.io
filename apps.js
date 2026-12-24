// RomaNewApps Catalog — Add new apps to this array whenever you publish a new release.
const APPS = [
  {
    id: "spike-escape",
    name: "Spike Escape: Space Tap Jump",
    category: "game",
    categoryLabel: "Arcade Game",
    platforms: "Android & iOS",
    packageId: "com.romanewapps.spikeescape.arcade",
    icon: "assets/spike-escape-icon.png",
    description:
      "Fast one-tap endless space climber! Bounce wall-to-wall, dodge glowing crystal spikes, grab Protect Shields & Coin Magnets, complete offline missions, and unlock 6 orb skins & 4 trails.",
    highlights: [
      "One-Tap Space Arcade",
      "6 Skins & 4 Trails",
      "Cosmic Power-Ups",
      "100% Offline"
    ],
    websiteUrl: "spikeescape/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.romanewapps.spikeescape.arcade",
    privacyUrl: "spikeescape/privacy-policy.html",
    theme: {
      accent: "#ec4899",
      accent2: "#22d3ee",
      glow: "rgba(236, 72, 153, 0.22)",
      badgeBg: "rgba(236, 72, 153, 0.16)",
      badgeText: "#f472b6"
    }
  },
  {
    id: "magic-sort",
    name: "Magic Sort — Mystical Water Sort Puzzle",
    category: "game",
    categoryLabel: "Puzzle Game",
    platforms: "Android & iOS",
    packageId: "com.romanewapps.magicsortpuzzle",
    icon: "assets/magic-sort-icon.svg",
    description:
      "A stylized 2D alchemy water sort puzzle crafted for smooth 60/120 FPS mobile play. Sort glowing potions, overcome mystical obstacles, fill cauldron chests, and unwind online or offline.",
    highlights: [
      "Verified Solvable Levels",
      "Mystical Obstacles",
      "Boosters & Cauldron",
      "Playable Offline"
    ],
    websiteUrl: "magicsortpuzzle/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.romanewapps.magicsortpuzzle",
    privacyUrl: "magicsortpuzzle/privacy.html",
    termsUrl: "magicsortpuzzle/terms.html",
    supportUrl: "magicsortpuzzle/support.html",
    theme: {
      accent: "#a855f7",
      accent2: "#22d3ee",
      glow: "rgba(168, 85, 247, 0.22)",
      badgeBg: "rgba(168, 85, 247, 0.16)",
      badgeText: "#c084fc"
    }
  },
  {
    id: "dots-connect",
    name: "Dots Connect: Color Dot Puzzle",
    category: "game",
    categoryLabel: "Puzzle Game",
    platforms: "Android & iOS",
    packageId: "com.romanewapps.dotsconnectpuzzle",
    icon: "assets/icon.png",
    description:
      "Connect matching colorful dots, close glowing 2×2 squares to clear colors board-wide, and enjoy 150 handcrafted offline levels across 15 illustrated worlds plus bonus minigames.",
    highlights: [
      "150 Levels & 15 Worlds",
      "Squares, Rockets & TNT",
      "Bonus Minigames",
      "100% Offline"
    ],
    websiteUrl: "dotsconnectpuzzle/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.romanewapps.dotsconnectpuzzle",
    privacyUrl: "dotsconnectpuzzle/privacy.html",
    termsUrl: "dotsconnectpuzzle/terms.html",
    theme: {
      accent: "#14b8a6",
      accent2: "#3b82f6",
      glow: "rgba(46, 229, 196, 0.2)",
      badgeBg: "rgba(20, 184, 166, 0.16)",
      badgeText: "#2dd4bf"
    }
  },
  {
    id: "phone-locator-2023",
    name: "Phone Number Locator",
    subtitleAr: "معرفة موقع رقم الهاتف",
    category: "utility",
    categoryLabel: "Utility",
    platforms: "Android",
    packageId: "com.romanewapps.locatephonenumber2023",
    icon: "assets/phone-locator-2023-icon.png",
    description:
      "A fast, bilingual Material 3 Android utility that identifies countries from international dialing prefixes, pins country reference regions on Google Maps, and keeps your personal blocklist strictly on-device.",
    highlights: [
      "Instant Prefix Lookup",
      "Interactive Region Map",
      "Private Local Blocklist",
      "EN & AR Bilingual"
    ],
    websiteUrl: "locatephonenumber2023/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.romanewapps.locatephonenumber2023",
    privacyUrl: "locatephonenumber2023/privacy.html",
    termsUrl: "locatephonenumber2023/terms.html",
    supportUrl: "locatephonenumber2023/support.html",
    theme: {
      accent: "#ef4444",
      accent2: "#f97316",
      glow: "rgba(239, 68, 68, 0.2)",
      badgeBg: "rgba(239, 68, 68, 0.15)",
      badgeText: "#fb7185"
    }
  },
  {
    id: "phone-locator-2017",
    name: "Caller Country & Dial Code Lookup",
    subtitleAr: "معرفة مكان المتصل",
    category: "utility",
    categoryLabel: "Utility",
    platforms: "Android",
    packageId: "com.romanewapps.locatephonenumber2017",
    icon: "assets/phone-locator-2017-icon.png",
    description:
      "Instantly detect the country linked to any international phone dialing code (+ or 00), search and copy 22 Arab and 50+ global country codes, and explore reference maps locally with zero GPS tracking.",
    highlights: [
      "Smart Country Detection",
      "70+ Dialing Codes",
      "On-Device Privacy",
      "EN & AR Support"
    ],
    websiteUrl: "locatephonenumber2017/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.romanewapps.locatephonenumber2017",
    privacyUrl: "locatephonenumber2017/privacy-policy.html",
    termsUrl: "locatephonenumber2017/terms.html",
    theme: {
      accent: "#06b6d4",
      accent2: "#2563eb",
      glow: "rgba(6, 182, 212, 0.2)",
      badgeBg: "rgba(6, 182, 212, 0.15)",
      badgeText: "#22d3ee"
    }
  }
];

(function initSite() {
  // Theme switcher with persistence
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("romanewapps-theme");
  const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      const icon = themeBtn.querySelector(".theme-icon");
      if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#070b14" : "#f5f8ff");
    }
  }

  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("romanewapps-theme", next);
      applyTheme(next);
    });
  }

  // Catalog rendering (only on index page)
  const grid = document.getElementById("appsGrid");
  if (!grid) return;

  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("appSearch");
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const resetBtn = document.getElementById("resetFilterBtn");

  // Update dynamic counters
  const gameCount = APPS.filter((a) => a.category === "game").length;
  const utilityCount = APPS.filter((a) => a.category === "utility").length;
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setText("statTotalApps", APPS.length);
  setText("statGames", gameCount);
  setText("statUtilities", utilityCount);
  setText("countAll", APPS.length);
  setText("countGame", gameCount);
  setText("countUtility", utilityCount);

  let activeFilter = "all";
  let query = "";

  const externalSvg =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
  const playSvg =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3.87v16.26a1 1 0 0 0 1.5.86l14.08-8.13a1 1 0 0 0 0-1.72L6.5 3.01A1 1 0 0 0 5 3.87Z"/></svg>';

  function createCard(app) {
    const card = document.createElement("article");
    card.className = "app-card";
    card.style.setProperty("--card-accent", app.theme.accent);
    card.style.setProperty("--card-accent-2", app.theme.accent2);
    card.style.setProperty("--card-glow", app.theme.glow);
    card.style.setProperty("--card-badge-bg", app.theme.badgeBg);
    card.style.setProperty("--card-badge-text", app.theme.badgeText);

    const subtitleHtml = app.subtitleAr
      ? `<div class="app-subtitle-ar" lang="ar">${app.subtitleAr}</div>`
      : "";

    const chipsHtml = app.highlights
      .map((item) => `<span class="feature-chip">${item}</span>`)
      .join("");

    const sublinks = [];
    if (app.privacyUrl) {
      sublinks.push(`<a href="${app.privacyUrl}">Privacy Policy</a>`);
    }
    if (app.termsUrl) {
      sublinks.push(`<a href="${app.termsUrl}">Terms of Service</a>`);
    }
    if (app.supportUrl) {
      sublinks.push(`<a href="${app.supportUrl}">Support &amp; FAQ</a>`);
    }

    card.innerHTML = `
      <div>
        <div class="app-top">
          <div class="app-icon-wrap">
            <img class="app-icon" src="${app.icon}" alt="${app.name} icon" loading="lazy" />
          </div>
          <div class="app-meta">
            <div class="app-badges">
              <span class="badge badge-category">${app.categoryLabel}</span>
              <span class="badge badge-platform">${app.platforms}</span>
            </div>
            <h3 class="app-title">${app.name}</h3>
            ${subtitleHtml}
            <span class="app-package">${app.packageId}</span>
          </div>
        </div>
        <p class="app-desc">${app.description}</p>
        <div class="feature-chips">${chipsHtml}</div>
      </div>

      <div>
        <div class="app-actions">
          <a class="app-btn-site" href="${app.websiteUrl}">
            Open App Page ${externalSvg}
          </a>
          <a class="app-btn-store" href="${app.playStoreUrl}" target="_blank" rel="noopener noreferrer">
            ${playSvg} Google Play
          </a>
        </div>
        <div class="app-sublinks">
          ${sublinks.join('<span aria-hidden="true">·</span>')}
        </div>
      </div>
    `;

    return card;
  }

  function render() {
    const q = query.trim().toLowerCase();
    const filtered = APPS.filter((app) => {
      const matchesCat = activeFilter === "all" || app.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        app.name,
        app.subtitleAr || "",
        app.categoryLabel,
        app.packageId,
        app.description,
        ...app.highlights
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    grid.innerHTML = "";
    filtered.forEach((app) => grid.appendChild(createCard(app)));

    if (emptyState) {
      emptyState.hidden = filtered.length > 0;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value || "";
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeFilter = "all";
      query = "";
      if (searchInput) searchInput.value = "";
      filterButtons.forEach((b) => {
        const isAll = b.dataset.filter === "all";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-selected", String(isAll));
      });
      render();
    });
  }

  render();
})();
