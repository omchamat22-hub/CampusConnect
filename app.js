(() => {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "campusconnect_theme",
    FAVORITES: "campusconnect_favorites",
    REGISTRATIONS: "campusconnect_registrations"
  };

  // Application state
  const state = {
    events: (window.CAMPUS_EVENTS || []).map((ev) => ({ ...ev })),
    searchQuery: "",
    category: "All",
    onlySaved: false,
    favorites: new Set(),
    registrations: [],
    activeModalEventId: null,
    lastConfirmedEventId: null
  };

  // DOM References
  const dom = {
    html: document.documentElement,
    themeToggle: document.getElementById("themeToggle"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
    navSavedBtn: document.getElementById("navSavedBtn"),
    headerSavedCount: document.getElementById("headerSavedCount"),

    heroEventCount: document.getElementById("heroEventCount"),
    heroTotalReg: document.getElementById("heroTotalReg"),
    heroSpotlightList: document.getElementById("heroSpotlightList"),

    featuredGrid: document.getElementById("featuredGrid"),
    eventsGrid: document.getElementById("eventsGrid"),
    emptyState: document.getElementById("emptyState"),
    resultsSummary: document.getElementById("resultsSummary"),

    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    filterPills: document.querySelectorAll(".filter-pill[data-category]"),
    savedFilterBtn: document.getElementById("savedFilterBtn"),
    savedFilterCount: document.getElementById("savedFilterCount"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),

    registrationForm: document.getElementById("registrationForm"),
    fullNameInput: document.getElementById("fullName"),
    emailInput: document.getElementById("email"),
    eventSelect: document.getElementById("eventSelect"),
    nameError: document.getElementById("nameError"),
    emailError: document.getElementById("emailError"),
    eventError: document.getElementById("eventError"),

    confirmationBox: document.getElementById("confirmationBox"),
    confirmMessage: document.getElementById("confirmMessage"),
    confirmName: document.getElementById("confirmName"),
    confirmEmail: document.getElementById("confirmEmail"),
    confirmEvent: document.getElementById("confirmEvent"),
    confirmMeta: document.getElementById("confirmMeta"),
    confirmPassId: document.getElementById("confirmPassId"),
    registerAnotherBtn: document.getElementById("registerAnotherBtn"),
    viewConfirmedEventBtn: document.getElementById("viewConfirmedEventBtn"),

    myRegistrationsCard: document.getElementById("myRegistrationsCard"),
    myRegCount: document.getElementById("myRegCount"),
    myRegList: document.getElementById("myRegList"),

    eventModal: document.getElementById("eventModal"),
    modalBackdrop: document.getElementById("modalBackdrop"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalBanner: document.getElementById("modalBanner"),
    modalCategory: document.getElementById("modalCategory"),
    modalFeaturedBadge: document.getElementById("modalFeaturedBadge"),
    modalTitle: document.getElementById("modalTitle"),
    modalOrganizer: document.getElementById("modalOrganizer"),
    modalDate: document.getElementById("modalDate"),
    modalTime: document.getElementById("modalTime"),
    modalVenue: document.getElementById("modalVenue"),
    modalRegCount: document.getElementById("modalRegCount"),
    modalProgressFill: document.getElementById("modalProgressFill"),
    modalCapacityText: document.getElementById("modalCapacityText"),
    modalFullDesc: document.getElementById("modalFullDesc"),
    modalHighlights: document.getElementById("modalHighlights"),
    modalPrereq: document.getElementById("modalPrereq"),
    modalFavBtn: document.getElementById("modalFavBtn"),
    modalFavLabel: document.getElementById("modalFavLabel"),
    modalRegisterBtn: document.getElementById("modalRegisterBtn"),

    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  /* ================================
     Storage & Initialization
     ================================ */

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private mode failures
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.THEME);
    } catch {
      saved = null;
    }
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
    dom.html.setAttribute("data-theme", theme);
  }

  function loadPersistedState() {
    const favList = readStorage(STORAGE_KEYS.FAVORITES, []);
    if (Array.isArray(favList)) {
      const validIds = new Set(state.events.map((e) => e.id));
      favList.forEach((id) => {
        if (validIds.has(id)) state.favorites.add(id);
      });
    }

    const savedRegs = readStorage(STORAGE_KEYS.REGISTRATIONS, []);
    if (Array.isArray(savedRegs)) {
      state.registrations = savedRegs;
      // Apply saved registration increments to event counts
      savedRegs.forEach((reg) => {
        const ev = getEventById(reg.eventId);
        if (ev) {
          ev.registeredCount += 1;
        }
      });
    }
  }

  /* ================================
     Helpers
     ================================ */

  function getEventById(id) {
    return state.events.find((ev) => ev.id === id) || null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCapacityPercent(ev) {
    return Math.min(100, Math.round((ev.registeredCount / ev.capacity) * 100));
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2800);
  }

  function createHeartSvg() {
    return `
      <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    `;
  }

  function createPinSvg() {
    return `
      <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    `;
  }

  function createCalendarSvg() {
    return `
      <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    `;
  }

  /* ================================
     Rendering
     ================================ */

  function buildEventCardHtml(ev) {
    const isFav = state.favorites.has(ev.id);
    const pct = getCapacityPercent(ev);
    const spotsLeft = Math.max(0, ev.capacity - ev.registeredCount);

    return `
      <article class="event-card" data-event-id="${escapeHtml(ev.id)}">
        <div class="card-banner" style="background: ${escapeHtml(ev.accent)}">
          <div class="card-banner-badges">
            <span class="category-badge category-${escapeHtml(ev.category)}">${escapeHtml(ev.category)}</span>
            ${ev.featured ? '<span class="featured-pill">&#9733; Featured</span>' : ""}
          </div>
          <button
            type="button"
            class="fav-btn"
            data-action="favorite"
            data-id="${escapeHtml(ev.id)}"
            aria-pressed="${isFav ? "true" : "false"}"
            aria-label="${isFav ? "Remove from saved events" : "Save event to favorites"}"
            title="${isFav ? "Saved" : "Save event"}"
          >
            ${createHeartSvg()}
          </button>
        </div>

        <div class="card-body">
          <div class="card-date-row">
            ${createCalendarSvg()}
            <span>${escapeHtml(ev.date)} &bull; ${escapeHtml(ev.time)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(ev.title)}</h3>
          <p class="card-desc">${escapeHtml(ev.shortDesc)}</p>

          <div class="card-meta">
            <div class="meta-row">
              <span class="meta-venue" title="${escapeHtml(ev.venue)}">
                ${createPinSvg()}
                <span>${escapeHtml(ev.venue)}</span>
              </span>
              <span class="meta-seats">${ev.registeredCount}/${ev.capacity} joined</span>
            </div>
            <div class="progress-track" aria-label="${pct}% filled, ${spotsLeft} spots remaining">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-action="details" data-id="${escapeHtml(ev.id)}">
              View Details
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-action="register" data-id="${escapeHtml(ev.id)}">
              Register
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderHeroStatsAndSpotlight() {
    const totalRegistrations = state.events.reduce((sum, ev) => sum + ev.registeredCount, 0);
    dom.heroEventCount.textContent = String(state.events.length);
    dom.heroTotalReg.textContent = totalRegistrations.toLocaleString();

    const spotlightEvents = state.events.filter((ev) => ev.featured).slice(0, 3);
    dom.heroSpotlightList.innerHTML = spotlightEvents
      .map(
        (ev) => `
        <button type="button" class="spotlight-item" data-action="details" data-id="${escapeHtml(ev.id)}">
          <div class="spotlight-item-main">
            <span class="category-badge category-${escapeHtml(ev.category)}">${escapeHtml(ev.category)}</span>
            <div class="spotlight-item-title">${escapeHtml(ev.title)}</div>
            <div class="spotlight-item-meta">${escapeHtml(ev.date)} &bull; ${ev.registeredCount} registered</div>
          </div>
          <span class="spotlight-arrow" aria-hidden="true">&rarr;</span>
        </button>
      `
      )
      .join("");
  }

  function renderFeaturedEvents() {
    const featured = state.events.filter((ev) => ev.featured);
    dom.featuredGrid.innerHTML = featured.map(buildEventCardHtml).join("");
  }

  function getFilteredEvents() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.events.filter((ev) => {
      const matchesCategory = state.category === "All" || ev.category === state.category;
      const matchesSaved = !state.onlySaved || state.favorites.has(ev.id);
      const matchesQuery = !query || ev.title.toLowerCase().includes(query);
      return matchesCategory && matchesSaved && matchesQuery;
    });
  }

  function renderFilteredEvents() {
    const filtered = getFilteredEvents();
    const total = state.events.length;

    dom.clearSearchBtn.hidden = state.searchQuery.length === 0;

    if (filtered.length === 0) {
      dom.eventsGrid.innerHTML = "";
      dom.eventsGrid.hidden = true;
      dom.emptyState.hidden = false;
      dom.resultsSummary.textContent = `Showing 0 of ${total} events`;
      return;
    }

    dom.eventsGrid.hidden = false;
    dom.emptyState.hidden = true;
    dom.eventsGrid.innerHTML = filtered.map(buildEventCardHtml).join("");

    const activeFilterLabel = state.onlySaved
      ? `saved ${state.category === "All" ? "" : state.category + " "}events`
      : state.category === "All"
        ? "events"
        : `${state.category} events`;
    dom.resultsSummary.textContent = `Showing ${filtered.length} of ${total} ${activeFilterLabel}`;
  }

  function renderSavedCounters() {
    const count = state.favorites.size;
    dom.headerSavedCount.textContent = String(count);
    dom.savedFilterCount.textContent = String(count);
    dom.savedFilterBtn.setAttribute("aria-pressed", state.onlySaved ? "true" : "false");
    dom.navSavedBtn.classList.toggle("is-active", state.onlySaved);
  }

  function renderEventSelectOptions() {
    const currentValue = dom.eventSelect.value;
    const options = state.events
      .map((ev) => {
        const spotsLeft = Math.max(0, ev.capacity - ev.registeredCount);
        return `<option value="${escapeHtml(ev.id)}">${escapeHtml(ev.title)} — ${escapeHtml(ev.date)} (${spotsLeft} left)</option>`;
      })
      .join("");

    dom.eventSelect.innerHTML = `<option value="">-- Choose an upcoming event --</option>${options}`;
    if (currentValue && getEventById(currentValue)) {
      dom.eventSelect.value = currentValue;
    }
  }

  function renderMyRegistrations() {
    const regs = state.registrations;
    if (regs.length === 0) {
      dom.myRegistrationsCard.hidden = true;
      return;
    }

    dom.myRegistrationsCard.hidden = false;
    dom.myRegCount.textContent = String(regs.length);
    dom.myRegList.innerHTML = regs
      .slice()
      .reverse()
      .map((reg) => {
        const ev = getEventById(reg.eventId);
        const title = ev ? ev.title : reg.eventTitle;
        const date = ev ? ev.date : reg.eventDate;
        return `
          <li class="my-reg-item">
            <div>
              <strong>${escapeHtml(title)}</strong>
              <span>${escapeHtml(date)} &bull; ${escapeHtml(reg.fullName)}</span>
            </div>
            <span class="my-reg-code">${escapeHtml(reg.passId)}</span>
          </li>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderHeroStatsAndSpotlight();
    renderFeaturedEvents();
    renderFilteredEvents();
    renderSavedCounters();
    renderEventSelectOptions();
    renderMyRegistrations();
  }

  /* ================================
     Actions & Interactions
     ================================ */

  function toggleTheme() {
    const current = dom.html.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    dom.html.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, next);
    } catch {
      // Ignore storage errors
    }
    showToast(`Switched to ${next} mode`);
  }

  function toggleFavorite(eventId) {
    const ev = getEventById(eventId);
    if (!ev) return;

    if (state.favorites.has(eventId)) {
      state.favorites.delete(eventId);
      showToast(`Removed "${ev.title}" from saved events`);
    } else {
      state.favorites.add(eventId);
      showToast(`Saved "${ev.title}" to favorites`);
    }

    writeStorage(STORAGE_KEYS.FAVORITES, Array.from(state.favorites));
    renderFeaturedEvents();
    renderFilteredEvents();
    renderSavedCounters();

    if (state.activeModalEventId === eventId) {
      updateModalFavoriteButton(eventId);
    }
  }

  function updateModalFavoriteButton(eventId) {
    const isFav = state.favorites.has(eventId);
    dom.modalFavBtn.setAttribute("aria-pressed", isFav ? "true" : "false");
    dom.modalFavLabel.textContent = isFav ? "Saved" : "Save Event";
  }

  function openEventModal(eventId) {
    const ev = getEventById(eventId);
    if (!ev) return;

    state.activeModalEventId = eventId;
    const pct = getCapacityPercent(ev);
    const spotsLeft = Math.max(0, ev.capacity - ev.registeredCount);

    dom.modalBanner.style.background = ev.accent;
    dom.modalCategory.className = `category-badge category-${ev.category}`;
    dom.modalCategory.textContent = ev.category;
    dom.modalFeaturedBadge.hidden = !ev.featured;

    dom.modalTitle.textContent = ev.title;
    dom.modalOrganizer.textContent = `Organized by ${ev.organizer}`;
    dom.modalDate.textContent = ev.date;
    dom.modalTime.textContent = ev.time;
    dom.modalVenue.textContent = ev.venue;
    dom.modalRegCount.textContent = `${ev.registeredCount} / ${ev.capacity} registered`;
    dom.modalProgressFill.style.width = `${pct}%`;
    dom.modalCapacityText.textContent = `${pct}% full • ${spotsLeft} spots remaining`;

    dom.modalFullDesc.textContent = ev.fullDesc;
    dom.modalHighlights.innerHTML = ev.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    dom.modalPrereq.textContent = ev.prerequisites;

    updateModalFavoriteButton(eventId);

    dom.eventModal.hidden = false;
    document.body.style.overflow = "hidden";
    const dialog = dom.eventModal.querySelector(".modal-dialog");
    if (dialog) dialog.focus();
  }

  function closeEventModal() {
    if (dom.eventModal.hidden) return;
    dom.eventModal.hidden = true;
    document.body.style.overflow = "";
    state.activeModalEventId = null;
  }

  function jumpToRegistration(eventId) {
    closeEventModal();
    showRegistrationForm();
    if (eventId && getEventById(eventId)) {
      dom.eventSelect.value = eventId;
      clearFieldError(dom.eventSelect, dom.eventError);
    }
    const registerSection = document.getElementById("register");
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setTimeout(() => {
      dom.fullNameInput.focus({ preventScroll: true });
    }, 350);
  }

  function setCategoryFilter(category) {
    state.category = category;
    dom.filterPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.category === category);
    });
    renderFilteredEvents();
  }

  function toggleSavedFilter() {
    state.onlySaved = !state.onlySaved;
    renderSavedCounters();
    renderFilteredEvents();
  }

  function resetAllFilters() {
    state.searchQuery = "";
    state.category = "All";
    state.onlySaved = false;
    dom.searchInput.value = "";
    dom.filterPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.category === "All");
    });
    renderSavedCounters();
    renderFilteredEvents();
  }

  /* ================================
     Form Validation & Submission
     ================================ */

  function setFieldError(inputEl, errorEl, message) {
    inputEl.classList.add("is-invalid");
    errorEl.textContent = message;
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove("is-invalid");
    errorEl.textContent = "";
  }

  function validateForm() {
    let valid = true;
    const fullName = dom.fullNameInput.value.trim();
    const email = dom.emailInput.value.trim();
    const eventId = dom.eventSelect.value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.length < 2) {
      setFieldError(dom.fullNameInput, dom.nameError, "Please enter your full name (at least 2 characters).");
      valid = false;
    } else {
      clearFieldError(dom.fullNameInput, dom.nameError);
    }

    if (!emailPattern.test(email)) {
      setFieldError(dom.emailInput, dom.emailError, "Please enter a valid email address.");
      valid = false;
    } else {
      clearFieldError(dom.emailInput, dom.emailError);
    }

    if (!eventId || !getEventById(eventId)) {
      setFieldError(dom.eventSelect, dom.eventError, "Please select an event to register.");
      valid = false;
    } else {
      clearFieldError(dom.eventSelect, dom.eventError);
    }

    return valid ? { fullName, email, eventId } : null;
  }

  function generatePassId() {
    const code = Math.floor(1000 + Math.random() * 9000);
    return `CC-2027-${code}`;
  }

  function showRegistrationForm() {
    dom.confirmationBox.hidden = true;
    dom.registrationForm.hidden = false;
  }

  function handleRegistrationSubmit(e) {
    e.preventDefault();
    const data = validateForm();
    if (!data) return;

    const ev = getEventById(data.eventId);
    if (!ev) return;

    ev.registeredCount += 1;
    if (ev.registeredCount > ev.capacity) {
      ev.capacity = ev.registeredCount;
    }

    const passId = generatePassId();
    const registrationRecord = {
      passId,
      fullName: data.fullName,
      email: data.email,
      eventId: ev.id,
      eventTitle: ev.title,
      eventDate: ev.date,
      createdAt: new Date().toISOString()
    };

    state.registrations.push(registrationRecord);
    state.lastConfirmedEventId = ev.id;
    writeStorage(STORAGE_KEYS.REGISTRATIONS, state.registrations);

    // Update UI & counters
    renderAll();

    // Populate confirmation box
    dom.confirmMessage.textContent = `We've reserved your seat for ${ev.title}. Show your Pass ID at the venue check-in desk.`;
    dom.confirmName.textContent = data.fullName;
    dom.confirmEmail.textContent = data.email;
    dom.confirmEvent.textContent = ev.title;
    dom.confirmMeta.textContent = `${ev.date} • ${ev.venue}`;
    dom.confirmPassId.textContent = passId;

    dom.registrationForm.hidden = true;
    dom.confirmationBox.hidden = false;
    dom.confirmationBox.focus();

    showToast(`Registered for ${ev.title}!`);
  }

  /* ================================
     Event Delegation & Listeners
     ================================ */

  function handleCardActionClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if (!id) return;

    if (action === "favorite") {
      toggleFavorite(id);
    } else if (action === "details") {
      openEventModal(id);
    } else if (action === "register") {
      jumpToRegistration(id);
    }
  }

  function bindEvents() {
    dom.themeToggle.addEventListener("click", toggleTheme);

    dom.mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !dom.mobileNav.hidden;
      dom.mobileNav.hidden = isOpen;
      dom.mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    dom.mobileNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        dom.mobileNav.hidden = true;
        dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    dom.navSavedBtn.addEventListener("click", () => {
      state.onlySaved = !state.onlySaved;
      renderSavedCounters();
      renderFilteredEvents();
      const eventsSection = document.getElementById("events");
      if (eventsSection) {
        eventsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    dom.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderFilteredEvents();
    });

    dom.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      dom.searchInput.value = "";
      renderFilteredEvents();
      dom.searchInput.focus();
    });

    dom.filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        setCategoryFilter(pill.dataset.category || "All");
      });
    });

    dom.savedFilterBtn.addEventListener("click", toggleSavedFilter);
    dom.resetFiltersBtn.addEventListener("click", resetAllFilters);

    dom.heroSpotlightList.addEventListener("click", handleCardActionClick);
    dom.featuredGrid.addEventListener("click", handleCardActionClick);
    dom.eventsGrid.addEventListener("click", handleCardActionClick);

    // Modal controls
    dom.closeModalBtn.addEventListener("click", closeEventModal);
    dom.modalBackdrop.addEventListener("click", closeEventModal);
    dom.modalFavBtn.addEventListener("click", () => {
      if (state.activeModalEventId) {
        toggleFavorite(state.activeModalEventId);
      }
    });
    dom.modalRegisterBtn.addEventListener("click", () => {
      if (state.activeModalEventId) {
        jumpToRegistration(state.activeModalEventId);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !dom.eventModal.hidden) {
        closeEventModal();
      }
    });

    // Registration form listeners
    dom.fullNameInput.addEventListener("input", () => clearFieldError(dom.fullNameInput, dom.nameError));
    dom.emailInput.addEventListener("input", () => clearFieldError(dom.emailInput, dom.emailError));
    dom.eventSelect.addEventListener("change", () => clearFieldError(dom.eventSelect, dom.eventError));
    dom.registrationForm.addEventListener("submit", handleRegistrationSubmit);

    dom.registerAnotherBtn.addEventListener("click", () => {
      dom.registrationForm.reset();
      showRegistrationForm();
      dom.fullNameInput.focus();
    });

    dom.viewConfirmedEventBtn.addEventListener("click", () => {
      if (state.lastConfirmedEventId) {
        openEventModal(state.lastConfirmedEventId);
      }
    });
  }

  /* ================================
     Boot
     ================================ */

  initTheme();
  loadPersistedState();
  bindEvents();
  renderAll();
})();
