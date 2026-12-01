/**
 * Medical Research Resources Map – Application Logic
 *
 * Modular architecture:
 *  - CONFIG / DOM helpers
 *  - Renderer (titles, dashboard cards, legend + pre-indexed search data)
 *  - TooltipController (viewport-clamped tooltip with dynamic arrow & keyboard support)
 *  - AccordionController (accessible mobile accordion synced with CSS breakpoint)
 *  - SearchController (O(n) pre-indexed search across title & description + mobile auto-expand)
 *  - ConsentController (safe storage, accessible DOM banner, idempotent GA4 loader)
 */

;(() => {
  "use strict";

  const CONFIG = Object.freeze({
    GA_ID: "G-LV8YC6BM42",
    CONSENT_KEY: "ga-consent",
    MOBILE_QUERY: "(max-width: 1024px)",
    TOOLTIP_OFFSET: 10,
    TOOLTIP_EDGE_PAD: 10,
    ARROW_EDGE_PAD: 16,
    ANIMATION_STEP_MS: 40,
    SVG_NS: "http://www.w3.org/2000/svg",
    ICONS: Object.freeze({
      info: [
        "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z",
        "M12 16v-4",
        "M12 8h.01"
      ],
      extLink: [
        "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        "M15 3h6v6",
        "M10 14L21 3"
      ],
      chevron: ["M6 9l6 6 6-6"]
    })
  });

  // ═══════════════ Utilities ═══════════════

  const safeStorage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    }
  };

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function createSvgIcon(extraClass, paths) {
    const svg = document.createElementNS(CONFIG.SVG_NS, "svg");
    svg.classList.add("card__icon", extraClass);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    for (const d of paths) {
      const path = document.createElementNS(CONFIG.SVG_NS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    }

    return svg;
  }

  // ═══════════════ Renderer ═══════════════

  function createCardElement(card, delayIndex) {
    const a = createEl("a", "card");
    a.href = card.link;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.setProperty("--card-accent", card.color);
    a.style.animationDelay = `${delayIndex * CONFIG.ANIMATION_STEP_MS}ms`;
    a.dataset.title = card.title.toLowerCase();
    a.dataset.tooltipTitle = card.title;
    a.dataset.tooltipBody = card.tooltip;

    const header = createEl("div", "card__header");
    header.appendChild(createEl("h3", "card__title", card.title));

    const icons = createEl("div", "card__icons");
    icons.appendChild(createSvgIcon("card__icon--info", CONFIG.ICONS.info));
    icons.appendChild(createSvgIcon("card__icon--link", CONFIG.ICONS.extLink));
    header.appendChild(icons);

    a.appendChild(header);
    a.appendChild(createEl("p", "card__desc", card.tooltip));

    return a;
  }

  function renderApp(dom, data) {
    document.documentElement.style.setProperty("--col-count", data.categories.length);

    const titlesFrag = document.createDocumentFragment();
    const dashboardFrag = document.createDocumentFragment();
    const legendFrag = document.createDocumentFragment();

    const titles = [];
    const columns = [];
    const indexedCards = [];
    let globalIndex = 0;

    data.categories.forEach((cat, idx) => {
      // Column title
      const titleEl = createEl("div", "column-title");
      titleEl.dataset.index = String(idx);
      titleEl.setAttribute("role", "button");
      titleEl.setAttribute("tabindex", "0");
      titleEl.setAttribute("aria-expanded", "false");
      titleEl.setAttribute("aria-controls", `column-${idx}`);
      titleEl.appendChild(createEl("div", "column-title__name", cat.name));
      titleEl.appendChild(createEl("div", "column-title__desc", cat.description || ""));
      titleEl.appendChild(createSvgIcon("column-title__chevron", CONFIG.ICONS.chevron));
      titles.push(titleEl);
      titlesFrag.appendChild(titleEl);

      // Column & cards
      const colEl = createEl("div", "column");
      colEl.id = `column-${idx}`;
      colEl.dataset.index = String(idx);

      for (const card of cat.cards) {
        const cardEl = createCardElement(card, globalIndex++);
        colEl.appendChild(cardEl);
        indexedCards.push({
          el: cardEl,
          colIdx: idx,
          searchText: `${card.title} ${card.tooltip}`.toLowerCase()
        });
      }

      columns.push(colEl);
      dashboardFrag.appendChild(colEl);
    });

    for (const item of data.legend) {
      const itemEl = createEl("div", "legend__item");
      const dot = createEl("span", "legend__dot");
      dot.style.backgroundColor = item.color;
      itemEl.appendChild(dot);
      itemEl.appendChild(createEl("span", "", item.label));
      legendFrag.appendChild(itemEl);
    }

    dom.titles.appendChild(titlesFrag);
    dom.dashboard.appendChild(dashboardFrag);
    dom.legend.appendChild(legendFrag);

    return { titles, columns, indexedCards };
  }

  // ═══════════════ Tooltip Controller ═══════════════

  function initTooltipController(dashboardEl) {
    const tooltip = createEl("div", "tooltip");
    tooltip.setAttribute("role", "tooltip");

    const titleEl = createEl("div", "tooltip__title");
    const bodyEl = createEl("div", "tooltip__body");
    const arrowEl = createEl("div", "tooltip__arrow");

    tooltip.append(titleEl, bodyEl, arrowEl);
    document.body.appendChild(tooltip);

    let activeCard = null;

    function show(card) {
      if (activeCard === card) return;
      activeCard = card;

      titleEl.textContent = card.dataset.tooltipTitle;
      bodyEl.textContent = card.dataset.tooltipBody;

      const anchor = card.querySelector(".card__icons") || card;
      const rect = anchor.getBoundingClientRect();

      tooltip.style.top = "-9999px";
      tooltip.classList.add("tooltip--visible");

      const tooltipWidth = tooltip.offsetWidth;
      const tooltipHeight = tooltip.offsetHeight;
      const anchorCenterX = rect.left + rect.width / 2;

      const left = Math.max(
        CONFIG.TOOLTIP_EDGE_PAD,
        Math.min(
          window.innerWidth - tooltipWidth - CONFIG.TOOLTIP_EDGE_PAD,
          anchorCenterX - tooltipWidth / 2
        )
      );

      const arrowLeft = Math.max(
        CONFIG.ARROW_EDGE_PAD,
        Math.min(tooltipWidth - CONFIG.ARROW_EDGE_PAD, anchorCenterX - left)
      );

      const shouldFlip = rect.top < tooltipHeight + 20;
      const top = shouldFlip
        ? rect.bottom + CONFIG.TOOLTIP_OFFSET
        : rect.top - tooltipHeight - CONFIG.TOOLTIP_OFFSET;

      tooltip.classList.toggle("tooltip--flipped", shouldFlip);
      tooltip.style.setProperty("--arrow-left", `${arrowLeft}px`);
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    }

    function hide() {
      if (!activeCard) return;
      activeCard = null;
      tooltip.classList.remove("tooltip--visible");
    }

    dashboardEl.addEventListener("mouseover", (e) => {
      const card = e.target.closest(".card");
      if (card) show(card);
    });

    dashboardEl.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) hide();
    });

    dashboardEl.addEventListener("focusin", (e) => {
      const card = e.target.closest(".card");
      if (card) show(card);
    });

    dashboardEl.addEventListener("focusout", (e) => {
      const card = e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) hide();
    });

    window.addEventListener("scroll", hide, { passive: true });
  }

  // ═══════════════ Accordion Controller (Mobile) ═══════════════

  function initAccordionController(titlesEl, titles, columns, mobileMedia) {
    function setExpanded(idx, expanded) {
      const col = columns[idx];
      const title = titles[idx];
      if (!col || !title) return;

      col.classList.toggle("column--expanded", expanded);
      title.classList.toggle("column-title--expanded", expanded);
      title.setAttribute("aria-expanded", String(expanded));
    }

    function toggleByElement(target) {
      if (!mobileMedia.matches) return;
      const title = target.closest(".column-title");
      if (!title) return;

      const idx = Number(title.dataset.index);
      const isExpanded = !columns[idx].classList.contains("column--expanded");
      setExpanded(idx, isExpanded);
    }

    titlesEl.addEventListener("click", (e) => toggleByElement(e.target));

    titlesEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleByElement(e.target);
      }
    });

    return { setExpanded };
  }

  // ═══════════════ Search Controller ═══════════════

  function initSearchController(searchEl, clearEl, indexedCards, colCount, accordion, mobileMedia) {
    function updateSearch() {
      const rawVal = searchEl.value;
      const query = rawVal.trim().toLowerCase();

      if (clearEl) {
        clearEl.hidden = rawVal.length === 0;
      }

      const matchedCols = new Uint8Array(colCount);

      for (const item of indexedCards) {
        const isMatch = !query || item.searchText.includes(query);
        item.el.classList.toggle("card--hidden", !isMatch);
        if (isMatch) matchedCols[item.colIdx] = 1;
      }

      if (mobileMedia.matches) {
        for (let i = 0; i < colCount; i++) {
          accordion.setExpanded(i, Boolean(query && matchedCols[i]));
        }
      }
    }

    function clearSearch() {
      searchEl.value = "";
      updateSearch();
      searchEl.focus();
    }

    searchEl.addEventListener("input", updateSearch);
    searchEl.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchEl.value.length > 0) {
        clearSearch();
      }
    });

    if (clearEl) {
      clearEl.addEventListener("click", clearSearch);
    }
  }

  // ═══════════════ Google Analytics Consent Controller ═══════════════

  function initConsentController() {
    let gaLoaded = false;

    function loadGoogleAnalytics() {
      if (gaLoaded) return;
      gaLoaded = true;

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${CONFIG.GA_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", CONFIG.GA_ID);
    }

    function showConsentBanner() {
      const banner = createEl("div", "consent-banner");
      banner.setAttribute("role", "dialog");
      banner.setAttribute("aria-label", "Analyse-Einwilligung");

      const text = createEl(
        "div",
        "consent-banner__text",
        "Wir nutzen Analysetools, um die Seite zu verbessern. Dabei werden Daten anonymisiert erfasst."
      );

      const actions = createEl("div", "consent-banner__actions");
      const btnReject = createEl("button", "consent-btn consent-btn--reject", "Ablehnen");
      btnReject.type = "button";

      const btnAccept = createEl("button", "consent-btn consent-btn--accept", "OK");
      btnAccept.type = "button";

      actions.append(btnReject, btnAccept);
      banner.append(text, actions);
      document.body.appendChild(banner);

      const dismiss = (decision) => {
        safeStorage.set(CONFIG.CONSENT_KEY, decision);
        banner.classList.add("consent-banner--hidden");
        if (decision === "granted") loadGoogleAnalytics();
        window.setTimeout(() => banner.remove(), 400);
      };

      btnAccept.addEventListener("click", () => dismiss("granted"));
      btnReject.addEventListener("click", () => dismiss("denied"));
    }

    const consent = safeStorage.get(CONFIG.CONSENT_KEY);
    if (consent === "granted") {
      loadGoogleAnalytics();
    } else if (consent === null) {
      showConsentBanner();
    }
  }

  // ═══════════════ Bootstrap ═══════════════

  function init() {
    if (typeof APP_DATA === "undefined") return;

    const dom = {
      titles: document.getElementById("column-titles"),
      dashboard: document.getElementById("dashboard"),
      legend: document.getElementById("legend"),
      search: document.getElementById("search-input"),
      searchClear: document.getElementById("search-clear")
    };

    if (!dom.titles || !dom.dashboard || !dom.legend || !dom.search) return;

    const mobileMedia = window.matchMedia(CONFIG.MOBILE_QUERY);
    const { titles, columns, indexedCards } = renderApp(dom, APP_DATA);

    initTooltipController(dom.dashboard);
    const accordion = initAccordionController(dom.titles, titles, columns, mobileMedia);
    initSearchController(
      dom.search,
      dom.searchClear,
      indexedCards,
      APP_DATA.categories.length,
      accordion,
      mobileMedia
    );
    initConsentController();
  }

  init();
})();
