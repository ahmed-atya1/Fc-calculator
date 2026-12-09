/* Purpose: DOM wiring, rendering, and interaction logic for the calculator. */

(function (global) {
  /* --- DOM references --- */
  const fc = global.FC;
  const elements = {
    buyPrice: document.getElementById("buy-price"),
    sellPrice: document.getElementById("sell-price"),
    playersCount: document.getElementById("players-count"),
    capitalTotal: document.getElementById("capital-total"),
    chips: Array.from(document.querySelectorAll(".chip")),
    stepButtons: Array.from(document.querySelectorAll(".player-stepper")),
    resetButton: document.getElementById("reset-btn"),
    profitCard: document.getElementById("profit-card"),
    lossCard: document.getElementById("loss-card"),
    profitTotal: document.getElementById("profit-total"),
    lossTotal: document.getElementById("loss-total"),
    profitPerPlayer: document.getElementById("profit-per-player"),
    lossPerPlayer: document.getElementById("loss-per-player"),
    profitCoinsTotal: document.getElementById("profit-coins-total"),
    lossCoinsTotal: document.getElementById("loss-coins-total"),
    profitPercent: document.getElementById("profit-percent"),
    lossPercent: document.getElementById("loss-percent"),
    breakEvenProfit: document.getElementById("break-even-profit"),
    visitorCount: document.getElementById("visitor-count"),
    onlineCounter: document.getElementById("online-counter"),
    onlineCount: document.getElementById("online-count")
  };
  const topbar = document.querySelector(".topbar");

  function updateTopbarScrollState() {
    topbar.classList.toggle("is-scrolled", window.scrollY > 0);
  }

  window.addEventListener("scroll", updateTopbarScrollState, { passive: true });
  updateTopbarScrollState();

  let renderFrameId = null;
  let presenceSessionId = null;
  let presenceRequestPending = false;
  let capitalBudgetMode = false;
  let stepperRepeat = null;
  const pointerDownButtons = new WeakSet();

  function setCounterStatus(element, key) {
    element.dataset.statusKey = key;
    element.textContent = global.FC_I18N ? global.FC_I18N.t(key) : key;
  }

  document.addEventListener("fc:languagechange", function () {
    [elements.visitorCount, elements.onlineCount].forEach(function (element) {
      if (element.dataset.statusKey) {
        setCounterStatus(element, element.dataset.statusKey);
      }
    });
  });

  function animateNumber(element, endValue, decimals) {
    if (element._rafId) {
      cancelAnimationFrame(element._rafId);
    }

    const startValue = Number(element.dataset.value || 0);
    const from = Number.isFinite(startValue) ? startValue : 0;
    const to = Number.isFinite(endValue) ? endValue : 0;
    const duration = 400;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = from + (to - from) * eased;
      const nextText = Number(current.toFixed(decimals)).toLocaleString("en-US");
      element.textContent = nextText;

      if (progress < 1) {
        element._rafId = requestAnimationFrame(tick);
      } else {
        element.textContent = Number(to.toFixed(decimals)).toLocaleString("en-US");
        element.dataset.value = String(to);
        element._rafId = null;
      }
    }

    element._rafId = requestAnimationFrame(tick);
  }

  function syncChipState(selectedPlayers) {
    elements.chips.forEach(function (chip) {
      const matches = Number(chip.dataset.players) === Number(selectedPlayers);
      chip.classList.toggle("is-active", matches);
    });
  }

  function setPlayersValue(value) {
    capitalBudgetMode = false;
    const safeValue = Math.max(1, Number(fc.digitsOnly(value)) || 1);
    elements.playersCount.value = fc.formatNumber(String(safeValue));
    syncChipState(safeValue);
    render();
  }

  function getHoldStep(elapsed) {
    const power = Math.min(12, Math.floor(elapsed / 1000));
    return Math.pow(10, power);
  }

  function getMarketPriceStep(price, direction) {
    if (direction > 0) {
      if (price < 1000) {
        return Math.min(1000, (Math.floor(price / 50) + 1) * 50);
      }
      if (price < 10000) {
        return 1000 + (Math.floor((price - 1000) / 100) + 1) * 100;
      }
      if (price < 50000) {
        return 10000 + (Math.floor((price - 10000) / 250) + 1) * 250;
      }
      if (price < 100000) {
        return 50000 + (Math.floor((price - 50000) / 500) + 1) * 500;
      }
      return 100000 + (Math.floor((price - 100000) / 1000) + 1) * 1000;
    }

    if (price <= 1000) {
      return Math.max(0, (Math.ceil(price / 50) - 1) * 50);
    }
    if (price <= 10000) {
      return 1000 + (Math.ceil((price - 1000) / 100) - 1) * 100;
    }
    if (price <= 50000) {
      return 10000 + (Math.ceil((price - 10000) / 250) - 1) * 250;
    }
    if (price <= 100000) {
      return 50000 + (Math.ceil((price - 50000) / 500) - 1) * 500;
    }
    return 100000 + (Math.ceil((price - 100000) / 1000) - 1) * 1000;
  }

  function adjustFromStepper(button, isInitial, startedAt) {
    const input = document.getElementById(button.dataset.adjustTarget);
    const direction = Number(button.dataset.adjustDirection);
    const currentValue = fc.parseNumericInput(input.value);
    const isPrice = input === elements.buyPrice || input === elements.sellPrice;
    const step = isInitial ? 1 : getHoldStep(Date.now() - startedAt);
    const minimum = input === elements.playersCount ? 1 : 0;
    const nextValue = isPrice
      ? getMarketPriceStep(currentValue, direction)
      : Math.max(minimum, currentValue + direction * step);

    if (input === elements.playersCount) {
      setPlayersValue(nextValue);
      return;
    }

    if (input === elements.capitalTotal) {
      capitalBudgetMode = true;
    }

    if (nextValue === 0 && input !== elements.capitalTotal) {
      input.value = "";
    } else {
      input.value = fc.formatNumber(String(nextValue));
    }
    render();
  }

  function stopStepperRepeat() {
    if (stepperRepeat) {
      global.clearTimeout(stepperRepeat.timeoutId);
      stepperRepeat = null;
    }
  }

  function startStepperRepeat(button) {
    stopStepperRepeat();
    const startedAt = Date.now();
    const state = {
      timeoutId: null,
      interval: 120
    };
    stepperRepeat = state;
    adjustFromStepper(button, true, startedAt);

    state.timeoutId = global.setTimeout(function repeatStep() {
      if (stepperRepeat !== state) {
        return;
      }

      adjustFromStepper(button, false, startedAt);
      state.interval = Math.max(20, state.interval * 0.8);
      state.timeoutId = global.setTimeout(repeatStep, state.interval);
    }, 250);
  }

  function setNeutralState() {
    animateNumber(elements.profitTotal, 0, 0);
    animateNumber(elements.lossTotal, 0, 0);
    animateNumber(elements.profitPerPlayer, 0, 0);
    animateNumber(elements.lossPerPlayer, 0, 0);
    animateNumber(elements.profitCoinsTotal, 0, 0);
    animateNumber(elements.lossCoinsTotal, 0, 0);
    elements.profitPercent.textContent = "+0.00%";
    elements.lossPercent.textContent = "+0.00%";
    animateNumber(elements.breakEvenProfit, 0, 0);

    elements.profitCard.classList.add("neutral-card");
    elements.lossCard.classList.add("neutral-card");
    elements.profitCard.classList.remove("is-active");
    elements.lossCard.classList.remove("is-active");
  }

  function applyNumericInputFormatting(input) {
    const digits = fc.digitsOnly(input.value);
    input.value = digits ? fc.formatNumber(digits) : "";

    if (input === elements.playersCount) {
      const count = Number(fc.digitsOnly(input.value)) || 0;
      syncChipState(count > 0 ? count : 1);
    }
  }

  function updateCardState(direction) {
    elements.profitCard.classList.remove("is-active");
    elements.lossCard.classList.remove("is-active");
    elements.profitCard.classList.add("neutral-card");
    elements.lossCard.classList.add("neutral-card");

    if (direction === "profit") {
      elements.profitCard.classList.remove("neutral-card");
      elements.profitCard.classList.add("is-active");
    }

    if (direction === "loss") {
      elements.lossCard.classList.remove("neutral-card");
      elements.lossCard.classList.add("is-active");
    }
  }

  function render() {
    const buyPrice = fc.parseNumericInput(elements.buyPrice.value);
    const sellPrice = fc.parseNumericInput(elements.sellPrice.value);
    let playersCount = Math.max(1, fc.parseNumericInput(elements.playersCount.value) || 1);

    if (capitalBudgetMode && buyPrice > 0) {
      playersCount = Math.floor(fc.parseNumericInput(elements.capitalTotal.value) / buyPrice);
      elements.playersCount.value = fc.formatNumber(String(playersCount));
      syncChipState(playersCount);
    } else if (!capitalBudgetMode) {
      elements.capitalTotal.value = fc.formatNumber(String(buyPrice * playersCount));
    }

    const hasAnyValue = buyPrice > 0 || sellPrice > 0;
    if (!hasAnyValue) {
      setNeutralState();
      return;
    }

    const stats = fc.calculateStats({
      buyPrice: elements.buyPrice.value,
      sellPrice: elements.sellPrice.value,
      playersCount: playersCount
    });

    const positive = stats.profitPerPlayer > 0;
    const negative = stats.profitPerPlayer < 0;

    animateNumber(elements.profitTotal, Math.max(stats.totalProfit, 0), 0);
    animateNumber(elements.lossTotal, Math.max(stats.totalLoss, 0), 0);
    animateNumber(elements.profitPerPlayer, Math.max(stats.profitPerPlayer, 0), 0);
    animateNumber(elements.lossPerPlayer, Math.max(stats.lossPerPlayer, 0), 0);
    animateNumber(elements.profitCoinsTotal, positive ? stats.totalCoins : 0, 0);
    animateNumber(elements.lossCoinsTotal, negative ? stats.totalCoins : 0, 0);
    animateNumber(elements.breakEvenProfit, Math.max(stats.breakEven, 0), 0);

    elements.profitPercent.textContent = fc.formatSignedPercent(Math.max(stats.percentage, 0));
    elements.lossPercent.textContent = fc.formatSignedPercent(Math.min(stats.percentage, 0));

    if (positive) {
      updateCardState("profit");
    } else if (negative) {
      updateCardState("loss");
    } else {
      elements.profitCard.classList.add("neutral-card");
      elements.lossCard.classList.add("neutral-card");
      elements.profitCard.classList.remove("is-active");
      elements.lossCard.classList.remove("is-active");
    }
  }

  function scheduleRender() {
    if (renderFrameId) {
      cancelAnimationFrame(renderFrameId);
    }

    renderFrameId = requestAnimationFrame(function () {
      render();
      renderFrameId = null;
    });
  }

  function resetForm() {
    elements.buyPrice.value = "";
    elements.sellPrice.value = "";
    elements.playersCount.value = String(fc.DEFAULTS.playersCount);
    capitalBudgetMode = false;
    syncChipState(fc.DEFAULTS.playersCount);
    render();
  }

  async function loadVisitorCount() {
    if (!fc.VISITOR_API_URL) {
      if (elements.visitorCount.dataset.hasCachedValue !== "true") {
        setCounterStatus(elements.visitorCount, "disabled");
      }
      return;
    }

    setCounterStatus(elements.visitorCount, "loading");
    try {
      const response = await fetch(fc.VISITOR_API_URL, { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Visitor counter returned HTTP " + response.status);
      }

      const result = await response.json();
      if (!Number.isSafeInteger(result.total) || result.total < 0) {
        throw new Error("Visitor counter returned an invalid total");
      }

      elements.visitorCount.textContent = result.total.toLocaleString("en-US");
      elements.visitorCount.dataset.hasCachedValue = "true";
      delete elements.visitorCount.dataset.statusKey;
      try {
        localStorage.setItem(elements.visitorCount.dataset.cacheKey, String(result.total));
      } catch (error) {
        console.warn("تعذر حفظ العدد الأخير للزوار:", error);
      }
    } catch (error) {
      if (elements.visitorCount.dataset.hasCachedValue !== "true") {
        setCounterStatus(elements.visitorCount, "unavailable");
      }
      console.error("تعذر تحميل عداد الزوار:", error);
    }
  }

  function getPresenceSessionId() {
    if (presenceSessionId) {
      return presenceSessionId;
    }

    try {
      const savedSessionId = localStorage.getItem("fc-presence-session");
      if (savedSessionId && /^[a-f0-9]{32}$/.test(savedSessionId)) {
        presenceSessionId = savedSessionId;
        return presenceSessionId;
      }
    } catch (error) {
      console.warn("تعذر قراءة معرّف جلسة الاتصال:", error);
    }

    const bytes = global.crypto.getRandomValues(new Uint8Array(16));
    presenceSessionId = Array.from(bytes, function (byte) {
      return byte.toString(16).padStart(2, "0");
    }).join("");

    try {
      localStorage.setItem("fc-presence-session", presenceSessionId);
    } catch (error) {
      console.warn("تعذر حفظ معرّف جلسة الاتصال:", error);
    }

    return presenceSessionId;
  }

  async function sendPresenceHeartbeat() {
    if (presenceRequestPending || !fc.PRESENCE_API_URL) {
      return;
    }

    presenceRequestPending = true;
    try {
      const response = await fetch(fc.PRESENCE_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: getPresenceSessionId() }),
        cache: "no-store"
      });
      if (!response.ok) {
        throw new Error("Presence counter returned HTTP " + response.status);
      }

      const result = await response.json();
      if (!Number.isSafeInteger(result.total) || result.total < 0) {
        throw new Error("Presence counter returned an invalid total");
      }

      elements.onlineCount.textContent = result.total.toLocaleString("en-US");
      delete elements.onlineCount.dataset.statusKey;
      elements.onlineCounter.classList.add("is-connected");
      elements.onlineCounter.classList.remove("is-unavailable");
    } catch (error) {
      const wasUnavailable = elements.onlineCounter.classList.contains("is-unavailable");
      setCounterStatus(elements.onlineCount, "unavailable");
      elements.onlineCounter.classList.remove("is-connected");
      elements.onlineCounter.classList.add("is-unavailable");
      if (!wasUnavailable) {
        console.error("تعذر تحديث عدد المتصلين:", error);
      }
    } finally {
      presenceRequestPending = false;
    }
  }

  function startPresenceCounter() {
    if (!fc.PRESENCE_API_URL) {
      setCounterStatus(elements.onlineCount, "disabled");
      elements.onlineCounter.classList.add("is-unavailable");
      return;
    }

    async function heartbeatLoop() {
      await sendPresenceHeartbeat();
      global.setTimeout(heartbeatLoop, 5000);
    }

    heartbeatLoop();
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) {
        sendPresenceHeartbeat();
      }
    });
  }

  elements.buyPrice.addEventListener("input", function () {
    applyNumericInputFormatting(this);
    scheduleRender();
  });

  elements.sellPrice.addEventListener("input", function () {
    applyNumericInputFormatting(this);
    scheduleRender();
  });

  elements.playersCount.addEventListener("input", function () {
    capitalBudgetMode = false;
    applyNumericInputFormatting(this);
    scheduleRender();
  });

  elements.capitalTotal.addEventListener("input", function () {
    capitalBudgetMode = true;
    applyNumericInputFormatting(this);
    scheduleRender();
  });

  elements.playersCount.addEventListener("keydown", function (event) {
    if (["e", "E", "+", "-", "."].includes(event.key)) {
      event.preventDefault();
    }
  });

  elements.stepButtons.forEach(function (button) {
    button.addEventListener("pointerdown", function (event) {
      if (event.button !== 0) {
        return;
      }
      event.preventDefault();
      pointerDownButtons.add(button);
      startStepperRepeat(button);
    });
    button.addEventListener("click", function (event) {
      if (event.detail === 0) {
        pointerDownButtons.delete(button);
        adjustFromStepper(button, true, Date.now());
      } else if (pointerDownButtons.has(button)) {
        pointerDownButtons.delete(button);
      } else {
        adjustFromStepper(button, true, Date.now());
      }
    });
    button.addEventListener("pointerleave", stopStepperRepeat);
    button.addEventListener("mouseleave", stopStepperRepeat);
    button.addEventListener("contextmenu", function (event) {
      event.preventDefault();
    });
    button.addEventListener("selectstart", function (event) {
      event.preventDefault();
    });
  });
  document.addEventListener("pointerup", stopStepperRepeat);
  document.addEventListener("pointercancel", stopStepperRepeat);
  global.addEventListener("mouseup", stopStepperRepeat);
  global.addEventListener("blur", stopStepperRepeat);

  elements.chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      setPlayersValue(chip.dataset.players);
    });
  });

  elements.resetButton.addEventListener("click", resetForm);

  elements.playersCount.value = String(fc.DEFAULTS.playersCount);
  syncChipState(fc.DEFAULTS.playersCount);
  render();
  loadVisitorCount();
  startPresenceCounter();
})(window);
