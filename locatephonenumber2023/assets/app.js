(function () {
  const COUNTRIES = [
    { key: "Egypt", iso: "EG", en: "Egypt", ar: "مصر", dial: "+20", flag: "🇪🇬", capEn: "Cairo", capAr: "القاهرة" },
    { key: "Saudi", iso: "SA", en: "Saudi Arabia", ar: "السعودية", dial: "+966", flag: "🇸🇦", capEn: "Riyadh", capAr: "الرياض" },
    { key: "UAE", iso: "AE", en: "United Arab Emirates", ar: "الإمارات", dial: "+971", flag: "🇦🇪", capEn: "Abu Dhabi", capAr: "أبو ظبي" },
    { key: "Algeria", iso: "DZ", en: "Algeria", ar: "الجزائر", dial: "+213", flag: "🇩🇿", capEn: "Algiers", capAr: "الجزائر" },
    { key: "Morocco", iso: "MA", en: "Morocco", ar: "المغرب", dial: "+212", flag: "🇲🇦", capEn: "Rabat", capAr: "الرباط" },
    { key: "Iraq", iso: "IQ", en: "Iraq", ar: "العراق", dial: "+964", flag: "🇮🇶", capEn: "Baghdad", capAr: "بغداد" },
    { key: "Jordan", iso: "JO", en: "Jordan", ar: "الأردن", dial: "+962", flag: "🇯🇴", capEn: "Amman", capAr: "عمّان" },
    { key: "Kuwait", iso: "KW", en: "Kuwait", ar: "الكويت", dial: "+965", flag: "🇰🇼", capEn: "Kuwait City", capAr: "مدينة الكويت" },
    { key: "Qatar", iso: "QA", en: "Qatar", ar: "قطر", dial: "+974", flag: "🇶🇦", capEn: "Doha", capAr: "الدوحة" },
    { key: "Oman", iso: "OM", en: "Oman", ar: "عُمان", dial: "+968", flag: "🇴🇲", capEn: "Muscat", capAr: "مسقط" },
    { key: "Bahrain", iso: "BH", en: "Bahrain", ar: "البحرين", dial: "+973", flag: "🇧🇭", capEn: "Manama", capAr: "المنامة" },
    { key: "Lebanon", iso: "LB", en: "Lebanon", ar: "لبنان", dial: "+961", flag: "🇱🇧", capEn: "Beirut", capAr: "بيروت" },
    { key: "Tunisia", iso: "TN", en: "Tunisia", ar: "تونس", dial: "+216", flag: "🇹🇳", capEn: "Tunis", capAr: "تونس" },
    { key: "Libya", iso: "LY", en: "Libya", ar: "ليبيا", dial: "+218", flag: "🇱🇾", capEn: "Tripoli", capAr: "طرابلس" },
    { key: "Sudan", iso: "SD", en: "Sudan", ar: "السودان", dial: "+249", flag: "🇸🇩", capEn: "Khartoum", capAr: "الخرطوم" },
    { key: "Syria", iso: "SY", en: "Syria", ar: "سوريا", dial: "+963", flag: "🇸🇾", capEn: "Damascus", capAr: "دمشق" },
    { key: "Yemen", iso: "YE", en: "Yemen", ar: "اليمن", dial: "+967", flag: "🇾🇪", capEn: "Sana'a", capAr: "صنعاء" },
    { key: "Palestine", iso: "PS", en: "Palestine", ar: "فلسطين", dial: "+970", flag: "🇵🇸", capEn: "Jerusalem", capAr: "القدس" },
    { key: "Mauritania", iso: "MR", en: "Mauritania", ar: "موريتانيا", dial: "+222", flag: "🇲🇷", capEn: "Nouakchott", capAr: "نواكشوط" },
    { key: "Somalia", iso: "SO", en: "Somalia", ar: "الصومال", dial: "+252", flag: "🇸🇴", capEn: "Mogadishu", capAr: "مقديشو" },
    { key: "Djibouti", iso: "DJ", en: "Djibouti", ar: "جيبوتي", dial: "+253", flag: "🇩🇯", capEn: "Djibouti", capAr: "جيبوتي" },
    { key: "Comoros", iso: "KM", en: "Comoros", ar: "جزر القمر", dial: "+269", flag: "🇰🇲", capEn: "Moroni", capAr: "موروني" }
  ];

  const BY_LONGEST_DIAL = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length);

  function normalizeDigits(str) {
    return (str || "")
      .replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660))
      .replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 0x06f0));
  }

  function detectCountry(raw) {
    const trimmed = normalizeDigits(raw).trim();
    if (!trimmed) return null;
    const explicit = trimmed.startsWith("+") || trimmed.startsWith("00");
    let digits = trimmed.replace(/\D/g, "");
    if (digits.startsWith("00")) digits = digits.slice(2);
    if (!digits) return null;

    for (const c of BY_LONGEST_DIAL) {
      const code = c.dial.slice(1);
      if (digits.startsWith(code) && (explicit || digits.length >= code.length + 4)) {
        return c;
      }
    }
    return null;
  }

  function getLang() {
    const saved = localStorage.getItem("site_lang");
    if (saved === "ar" || saved === "en") return saved;
    return (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("site_lang", lang);

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.textContent = lang === "ar" ? "English" : "العربية";
    }
    const searchInput = document.getElementById("codeSearch");
    if (searchInput) {
      searchInput.placeholder =
        lang === "ar"
          ? "ابحث باسم الدولة أو العاصمة أو كود الاتصال…"
          : "Search by country, capital, or dial code…";
    }
    renderCodes();
    updateDemo();
  }

  function getTheme() {
    const saved = localStorage.getItem("site_theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("site_theme", theme);
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
      themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function updateDemo() {
    const input = document.getElementById("demoInput");
    const result = document.getElementById("demoResult");
    if (!input || !result) return;

    const lang = document.documentElement.lang === "ar" ? "ar" : "en";
    const detected = detectCountry(input.value);

    if (detected) {
      const name = lang === "ar" ? detected.ar : detected.en;
      const cap = lang === "ar" ? detected.capAr : detected.capEn;
      result.innerHTML =
        `<span class="demo-flag">${detected.flag}</span>` +
        `<div><div class="demo-title">${name} (${detected.dial})</div>` +
        `<div class="demo-meta">${cap} • ${detected.iso}</div></div>`;
    } else {
      const prompt =
        lang === "ar"
          ? "اكتب رقماً يبدأ بـ ‎+20 أو ‎+966 أو ‎+971 لاكتشاف الدولة فوراً"
          : "Type a number starting with +20, +966, or +971 to auto-detect its country";
      result.innerHTML =
        `<span class="demo-flag">🌍</span>` +
        `<div class="demo-meta">${prompt}</div>`;
    }
  }

  function renderCodes() {
    const grid = document.getElementById("codesGrid");
    const searchInput = document.getElementById("codeSearch");
    if (!grid) return;

    const lang = document.documentElement.lang === "ar" ? "ar" : "en";
    const q = normalizeDigits(searchInput ? searchInput.value : "").trim().toLowerCase();
    const stripped = q.startsWith("+") ? q.slice(1) : q;

    const filtered = COUNTRIES.filter((c) => {
      if (!q) return true;
      return (
        c.en.toLowerCase().includes(q) ||
        c.ar.includes(q) ||
        c.capEn.toLowerCase().includes(q) ||
        c.capAr.includes(q) ||
        c.iso.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        (stripped && c.dial.slice(1).includes(stripped))
      );
    });

    if (filtered.length === 0) {
      const emptyMsg = lang === "ar" ? "لا توجد دول مطابقة للبحث" : "No matching countries found";
      grid.innerHTML = `<p style="color:var(--text-muted);margin:8px 0;">${emptyMsg}</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((c) => {
        const name = lang === "ar" ? c.ar : c.en;
        const cap = lang === "ar" ? c.capAr : c.capEn;
        return (
          `<button type="button" class="code-item" data-dial="${c.dial}" data-name="${name}">` +
          `<div class="code-item-left">` +
          `<span class="code-flag">${c.flag}</span>` +
          `<div style="text-align:start;">` +
          `<div class="code-name">${name}</div>` +
          `<div class="code-cap">${cap} • ${c.iso}</div>` +
          `</div></div>` +
          `<span class="code-pill">${c.dial}</span>` +
          `</button>`
        );
      })
      .join("");

    grid.querySelectorAll(".code-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dial = btn.getAttribute("data-dial");
        const name = btn.getAttribute("data-name");
        if (navigator.clipboard) {
          navigator.clipboard.writeText(dial).catch(() => {});
        }
        const msg =
          lang === "ar" ? `تم نسخ ${name} (${dial})` : `Copied ${name} (${dial})`;
        showToast(msg);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getTheme());
    applyLang(getLang());

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const next = document.documentElement.lang === "ar" ? "en" : "ar";
        applyLang(next);
      });
    }

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    const demoInput = document.getElementById("demoInput");
    if (demoInput) {
      demoInput.addEventListener("input", updateDemo);
      document.querySelectorAll(".demo-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          demoInput.value = chip.getAttribute("data-sample") || "";
          updateDemo();
          demoInput.focus();
        });
      });
    }

    const searchInput = document.getElementById("codeSearch");
    if (searchInput) {
      searchInput.addEventListener("input", renderCodes);
    }
  });
})();
