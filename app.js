/* ==========================================================================
   V-TRIP — Interactive Logic & LocalStorage Persistence
   ========================================================================== */

(function () {
  const DATA = window.VTRIP_DATA;
  const RATES = DATA.meta.rates;
  const STORE_KEY = "vtrip_state_v1";

  const CAT_COLORS = {
    Cruise: "#1b5e5a",
    Food: "#c25e2a",
    Stay: "#3d7a74",
    Flights: "#2b4d66",
    Activities: "#9a7026",
    Transport: "#6f8a87",
    Admin: "#8a857b",
    Extras: "#b5965d",
    Addons: "#d9822b"
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      const defaultAddons = {};
      DATA.optionalAddons.forEach((a) => {
        defaultAddons[a.id] = saved.addons && typeof saved.addons[a.id] === "boolean"
          ? saved.addons[a.id]
          : Boolean(a.defaultOn);
      });
      return {
        tier: saved.tier || "balanced",
        pax: saved.pax || 1,
        curr: saved.curr || "INR",
        region: "all",
        diningCat: "all",
        openDays: saved.openDays || { "day-4": true, "day-1": true },
        addons: defaultAddons,
        checks: saved.checks || {},
        notes: saved.notes || {}
      };
    } catch {
      const defaultAddons = {};
      DATA.optionalAddons.forEach((a) => (defaultAddons[a.id] = Boolean(a.defaultOn)));
      return {
        tier: "balanced",
        pax: 1,
        curr: "INR",
        region: "all",
        diningCat: "all",
        openDays: { "day-4": true, "day-1": true },
        addons: defaultAddons,
        checks: {},
        notes: {}
      };
    }
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        tier: state.tier,
        pax: state.pax,
        curr: state.curr,
        openDays: state.openDays,
        addons: state.addons,
        checks: state.checks,
        notes: state.notes
      }));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMoney(inrAmount, curr = state.curr) {
    const val = Math.round(inrAmount);
    if (curr === "VND") {
      const vnd = Math.round((inrAmount * RATES.inrToVnd) / 1000) * 1000;
      return vnd.toLocaleString("en-US") + "₫";
    }
    if (curr === "USD") {
      const usd = inrAmount / RATES.usdToInr;
      return "$" + usd.toLocaleString("en-US", { maximumFractionDigits: 0 });
    }
    return "₹" + val.toLocaleString("en-IN");
  }

  /* ---------- Countdown ---------- */
  function updateCountdown() {
    const target = new Date(DATA.meta.departureIso).getTime();
    const diff = target - Date.now();
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-mins");
    if (diff <= 0) {
      dEl.textContent = "0";
      hEl.textContent = "00";
      mEl.textContent = "00";
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    dEl.textContent = String(days);
    hEl.textContent = String(hours).padStart(2, "0");
    mEl.textContent = String(mins).padStart(2, "0");
  }

  /* ---------- Quick Facts ---------- */
  function renderFacts() {
    const grid = document.getElementById("facts-grid");
    grid.innerHTML = DATA.meta.quickFacts.map((f) => `
      <div class="fact-item">
        <span class="fact-label">${escapeHtml(f.label)}</span>
        <span class="fact-value">${escapeHtml(f.value)}</span>
      </div>
    `).join("");
  }

  /* ---------- Itinerary ---------- */
  function renderItinerary() {
    const list = document.getElementById("day-list");
    const filtered = state.region === "all"
      ? DATA.days
      : DATA.days.filter((d) => d.region === state.region || (state.region === "hoian" && d.id === "day-3"));

    list.innerHTML = filtered.map((d) => {
      const isOpen = Boolean(state.openDays[d.id]);
      const noteVal = state.notes[d.id] || "";
      const hasPhoto = Boolean(d.image);

      return `
        <article class="day-card ${d.isAnniversary ? "is-anniversary" : ""} ${isOpen ? "open" : ""}" data-day="${d.id}">
          <button type="button" class="day-header" aria-expanded="${isOpen}" data-toggle-day="${d.id}">
            <div class="day-badge">
              <span class="day-num">${escapeHtml(d.dayNum)}</span>
              <span class="day-date">${escapeHtml(d.date)}</span>
            </div>
            <div>
              <div class="day-title-row">
                <span class="day-region">${escapeHtml(d.regionLabel)}</span>
                ${d.isAnniversary ? '<span class="anniv-stamp">Anniversary Day</span>' : ""}
              </div>
              <h3 class="day-title">${escapeHtml(d.title)}</h3>
              <p class="day-summary">${escapeHtml(d.summary)}</p>
              <div class="day-meta-tags">
                ${d.highlights.map((h) => `<span class="chip">${escapeHtml(h)}</span>`).join("")}
              </div>
            </div>
            <span class="day-chevron" aria-hidden="true">▾</span>
          </button>

          <div class="day-body">
            <div class="day-body-grid ${hasPhoto ? "" : "no-photo"}">
              <div>
                <ul class="timeline">
                  ${d.schedule.map((s) => {
                    const tagClass = s.tag === "Anniversary"
                      ? "anniversary"
                      : s.tag === "Romantic" ? "romantic" : "";
                    return `
                      <li class="tl-item">
                        <div class="tl-time">${escapeHtml(s.time)}</div>
                        <div>
                          <div class="tl-head">
                            <h4 class="tl-title">${escapeHtml(s.title)}</h4>
                            <span class="tl-tag ${tagClass}">${escapeHtml(s.tag)}</span>
                          </div>
                          <p class="tl-detail">${escapeHtml(s.detail)}</p>
                        </div>
                      </li>
                    `;
                  }).join("")}
                </ul>
                <div class="day-tip"><strong>Pro Tip:</strong> ${escapeHtml(d.tip)}</div>
                <div class="day-notes">
                  <label for="note-${d.id}">Personal Notes / Booking Ref (auto-saved)</label>
                  <textarea id="note-${d.id}" data-note-day="${d.id}" placeholder="Add hotel name, confirmation code, restaurant reservation time...">${escapeHtml(noteVal)}</textarea>
                </div>
              </div>
              ${hasPhoto ? `
                <aside class="day-aside">
                  <img src="${escapeHtml(d.image)}" alt="${escapeHtml(d.imageAlt || d.title)}">
                  <div class="day-info-box">
                    <div class="day-info-row"><span>Weather (Late Feb)</span><strong>${escapeHtml(d.weather)}</strong></div>
                    <div class="day-info-row"><span>Overnight Stay</span><strong>${escapeHtml(d.stay)}</strong></div>
                  </div>
                </aside>
              ` : `
                <div class="day-info-box" style="margin-top:1rem; flex-direction:row; flex-wrap:wrap; gap:1.5rem;">
                  <div class="day-info-row"><span>Weather (Late Feb)</span><strong>${escapeHtml(d.weather)}</strong></div>
                  <div class="day-info-row"><span>Overnight Stay</span><strong>${escapeHtml(d.stay)}</strong></div>
                </div>
              `}
            </div>
          </div>
        </article>
      `;
    }).join("");

    list.querySelectorAll("[data-toggle-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleDay;
        state.openDays[id] = !state.openDays[id];
        saveState();
        const card = btn.closest(".day-card");
        card.classList.toggle("open", state.openDays[id]);
        btn.setAttribute("aria-expanded", String(state.openDays[id]));
      });
    });

    list.querySelectorAll("[data-note-day]").forEach((ta) => {
      ta.addEventListener("input", () => {
        state.notes[ta.dataset.noteDay] = ta.value;
        saveState();
      });
    });
  }

  /* ---------- Flights & Stays ---------- */
  function renderFlightsAndStays() {
    const intlGrid = document.getElementById("intl-flights-grid");
    intlGrid.innerHTML = DATA.flights.international.map((f, idx) => `
      <article class="card">
        <p class="card-kicker ${idx === 0 ? "amber" : ""}">${escapeHtml(f.label)}</p>
        <h3>${escapeHtml(f.airline)} · ${escapeHtml(f.code)}</h3>
        <p style="margin:0 0 0.65rem; font-size:0.86rem; color:var(--ink-soft);">${escapeHtml(f.route)}</p>
        <div class="flight-row">
          <span><strong>Outbound:</strong> ${escapeHtml(f.outbound)}</span>
          <span><strong>Return:</strong> ${escapeHtml(f.inbound)}</span>
        </div>
        <p style="margin:0.55rem 0 0; font-size:0.84rem; color:var(--ink-soft);">${escapeHtml(f.note)}</p>
        <div class="flight-fare">${escapeHtml(f.estInr)}</div>
      </article>
    `).join("");

    const dom = DATA.flights.domestic;
    document.getElementById("domestic-strip").innerHTML = `
      <div style="min-width:0; flex:1 1 220px;">
        <p class="card-kicker" style="margin-bottom:0.2rem;">Domestic Hop · ${escapeHtml(dom.duration)}</p>
        <strong style="font-size:0.96rem;">${escapeHtml(dom.route)}</strong>
        <p style="margin:0.2rem 0 0; font-size:0.84rem; color:var(--ink-soft);">${escapeHtml(dom.tip)}</p>
      </div>
      <div class="flight-fare" style="margin-top:0;">${escapeHtml(dom.estInr)}</div>
    `;

    document.getElementById("stays-grid").innerHTML = DATA.stays.map((s) => `
      <article class="card">
        <p class="card-kicker ${s.city.includes("Lan Ha") ? "amber" : ""}">${escapeHtml(s.tier)}</p>
        <h3>${escapeHtml(s.city)}</h3>
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">${escapeHtml(s.area)}</div>
        <div class="stay-price">${escapeHtml(s.priceRange)}</div>
        <ul class="stays-list">
          ${s.picks.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>
        <p class="stay-note">${escapeHtml(s.tip)}</p>
      </article>
    `).join("");
  }

  /* ---------- Budget Calculator ---------- */
  function renderAddons() {
    const wrap = document.getElementById("addons-list");
    wrap.innerHTML = DATA.optionalAddons.map((a) => `
      <label class="addon-item">
        <span class="addon-label-wrap">
          <input type="checkbox" data-addon="${a.id}" ${state.addons[a.id] ? "checked" : ""}>
          <span>${escapeHtml(a.label)}</span>
        </span>
        <span class="addon-cost">${formatMoney(a.perPerson * state.pax)}</span>
      </label>
    `).join("");

    wrap.querySelectorAll("[data-addon]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.addons[cb.dataset.addon] = cb.checked;
        saveState();
        renderBudget();
      });
    });
  }

  function renderBudget() {
    const mult = state.pax;
    const catTotals = {};
    let groundSum = 0;

    const rows = DATA.budgetItems.map((item) => {
      const amtInr = item[state.tier] * mult;
      groundSum += amtInr;
      catTotals[item.category] = (catTotals[item.category] || 0) + amtInr;
      return `
        <tr>
          <td>
            <span class="cat-dot" style="background:${CAT_COLORS[item.category] || "#888"}"></span>
            ${escapeHtml(item.label)}
          </td>
          <td style="color:var(--ink-muted); font-size:0.8rem;">${escapeHtml(item.category)}</td>
          <td><strong>${formatMoney(amtInr)}</strong></td>
        </tr>
      `;
    });

    let activeAddonSum = 0;
    let intlFlightInr = 0;
    DATA.optionalAddons.forEach((a) => {
      if (!state.addons[a.id]) return;
      const amt = a.perPerson * mult;
      activeAddonSum += amt;
      if (a.isExternal) {
        intlFlightInr += amt;
      } else {
        catTotals.Addons = (catTotals.Addons || 0) + amt;
      }
      rows.push(`
        <tr class="is-addon">
          <td>
            <span class="cat-dot" style="background:${a.isExternal ? "#2b4d66" : CAT_COLORS.Addons}"></span>
            ${escapeHtml(a.label)}
          </td>
          <td style="color:var(--ink-muted); font-size:0.8rem;">${a.isExternal ? "Intl Flight" : "Add-on"}</td>
          <td><strong>${formatMoney(amt)}</strong></td>
        </tr>
      `);
    });

    document.getElementById("budget-tbody").innerHTML = rows.join("");
    renderAddons();

    const grandTotalInr = groundSum + activeAddonSum;
    const groundOnlyWithAddonsInr = grandTotalInr - intlFlightInr;

    const paxText = mult === 2 ? "Couple (2 Travelers)" : "Per Person";
    document.getElementById("total-label").textContent = intlFlightInr > 0
      ? `All-In Estimate (incl. BLR↔HAN) · ${paxText}`
      : `Ground Trip Estimate · ${paxText}`;

    document.getElementById("total-figure").textContent = formatMoney(grandTotalInr);

    const otherCurr = state.curr === "INR"
      ? `${formatMoney(grandTotalInr, "VND")} · ${formatMoney(grandTotalInr, "USD")}`
      : `${formatMoney(grandTotalInr, "INR")} · ${formatMoney(grandTotalInr, state.curr === "USD" ? "VND" : "USD")}`;
    const flightNote = intlFlightInr > 0
      ? ` (Ground only: ${formatMoney(groundOnlyWithAddonsInr)})`
      : " · Toggle BLR↔HAN flights below to view all-in total";
    document.getElementById("total-sub").textContent = `${otherCurr}${flightNote}`;

    // Stacked bar
    const barTotal = Object.values(catTotals).reduce((s, v) => s + v, 0) + (intlFlightInr || 0);
    const barEntries = Object.entries(catTotals);
    if (intlFlightInr > 0) barEntries.push(["Intl Flight", intlFlightInr]);

    document.getElementById("stack-bar").innerHTML = barEntries.map(([cat, val]) => {
      const pct = barTotal > 0 ? (val / barTotal) * 100 : 0;
      const color = cat === "Intl Flight" ? "#1e3a52" : (CAT_COLORS[cat] || "#888");
      return `<div style="width:${pct.toFixed(2)}%; background:${color};" title="${escapeHtml(cat)}: ${formatMoney(val)}"></div>`;
    }).join("");

    document.getElementById("stack-legend").innerHTML = barEntries.map(([cat, val]) => {
      const color = cat === "Intl Flight" ? "#1e3a52" : (CAT_COLORS[cat] || "#888");
      return `<span><span class="cat-dot" style="background:${color}; margin-right:0.3rem;"></span>${escapeHtml(cat)} ${Math.round((val / barTotal) * 100)}%</span>`;
    }).join("");

    // Sync segmented controls
    document.querySelectorAll("#tier-control .seg-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.tier === state.tier)
    );
    document.querySelectorAll("#pax-control .seg-btn").forEach((b) =>
      b.classList.toggle("active", Number(b.dataset.pax) === state.pax)
    );
    document.querySelectorAll("#curr-control .seg-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.curr === state.curr)
    );
  }

  /* ---------- Currency Converter ---------- */
  function updateConverter() {
    const raw = parseFloat(document.getElementById("conv-amount").value);
    const amt = isNaN(raw) || raw < 0 ? 0 : raw;
    const from = document.getElementById("conv-from").value;

    let inr = amt;
    if (from === "VND") inr = amt / RATES.inrToVnd;
    if (from === "USD") inr = amt * RATES.usdToInr;

    const vnd = inr * RATES.inrToVnd;
    const usd = inr / RATES.usdToInr;

    document.getElementById("conv-inr").textContent = "₹" + inr.toLocaleString("en-IN", { maximumFractionDigits: inr >= 100 ? 0 : 1 });
    document.getElementById("conv-vnd").textContent = Math.round(vnd).toLocaleString("en-US") + "₫";
    document.getElementById("conv-usd").textContent = "$" + usd.toLocaleString("en-US", { minimumFractionDigits: usd < 20 ? 2 : 0, maximumFractionDigits: 2 });
  }

  /* ---------- Dining ---------- */
  function renderDining() {
    const grid = document.getElementById("dining-grid");
    const items = state.diningCat === "all"
      ? DATA.dining
      : DATA.dining.filter((d) => d.category === state.diningCat);

    const catLabel = {
      street: "Street & Seafood",
      romantic: "Romantic",
      cafe: "Café & View",
      indian: "Indian / Veg"
    };

    grid.innerHTML = items.map((d) => `
      <article class="dining-card">
        <div class="dining-top">
          <span class="dining-city">${escapeHtml(d.city)}</span>
          <span class="dining-cat ${escapeHtml(d.category)}">${escapeHtml(catLabel[d.category] || d.category)}</span>
        </div>
        <h3 class="dining-name">${escapeHtml(d.name)}</h3>
        <p class="dining-note">${escapeHtml(d.note)}</p>
        <div class="dining-price">${escapeHtml(d.price)}</div>
      </article>
    `).join("");
  }

  /* ---------- Checklist ---------- */
  function renderChecklist() {
    const grid = document.getElementById("checklist-grid");
    let total = 0;
    let done = 0;

    grid.innerHTML = DATA.checklist.map((g) => `
      <article class="card">
        <p class="card-kicker">${escapeHtml(g.group)}</p>
        <ul class="check-list">
          ${g.items.map((item) => {
            total += 1;
            const checked = Boolean(state.checks[item.id]);
            if (checked) done += 1;
            return `
              <li class="check-item ${checked ? "done" : ""}">
                <label>
                  <input type="checkbox" data-check="${item.id}" ${checked ? "checked" : ""}>
                  <span>
                    <span class="check-text">${escapeHtml(item.text)}</span>
                    <span class="check-when">${escapeHtml(item.when)}</span>
                  </span>
                </label>
              </li>
            `;
          }).join("")}
        </ul>
      </article>
    `).join("");

    document.getElementById("progress-label").textContent = `${done} / ${total} done`;
    document.getElementById("progress-fill").style.width = `${total ? Math.round((done / total) * 100) : 0}%`;

    grid.querySelectorAll("[data-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checks[cb.dataset.check] = cb.checked;
        saveState();
        renderChecklist();
      });
    });
  }

  /* ---------- Bind Global Controls ---------- */
  function bindEvents() {
    document.getElementById("print-btn").addEventListener("click", () => window.print());

    document.querySelectorAll("#region-filters .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.region = btn.dataset.region;
        document.querySelectorAll("#region-filters .pill-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderItinerary();
      });
    });

    document.getElementById("expand-all-btn").addEventListener("click", () => {
      DATA.days.forEach((d) => (state.openDays[d.id] = true));
      saveState();
      renderItinerary();
    });

    document.getElementById("collapse-all-btn").addEventListener("click", () => {
      DATA.days.forEach((d) => (state.openDays[d.id] = false));
      saveState();
      renderItinerary();
    });

    document.querySelectorAll("#tier-control .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.tier = b.dataset.tier;
        saveState();
        renderBudget();
      });
    });

    document.querySelectorAll("#pax-control .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.pax = Number(b.dataset.pax);
        saveState();
        renderBudget();
      });
    });

    document.querySelectorAll("#curr-control .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.curr = b.dataset.curr;
        saveState();
        renderBudget();
      });
    });

    document.getElementById("conv-amount").addEventListener("input", updateConverter);
    document.getElementById("conv-from").addEventListener("change", updateConverter);

    document.querySelectorAll("#dining-filters .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.diningCat = btn.dataset.cat;
        document.querySelectorAll("#dining-filters .pill-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderDining();
      });
    });

    document.getElementById("reset-checks-btn").addEventListener("click", () => {
      state.checks = {};
      saveState();
      renderChecklist();
    });
  }

  /* ---------- Init ---------- */
  renderFacts();
  renderItinerary();
  renderFlightsAndStays();
  renderBudget();
  updateConverter();
  renderDining();
  renderChecklist();
  updateCountdown();
  bindEvents();
  setInterval(updateCountdown, 30000);
})();
