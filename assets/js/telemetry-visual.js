/**
 * Interactive SOC Pipeline Visual inside the Hero Card.
 * Cycles smoothly through authentic log-to-alert telemetry steps.
 */
(function () {
  "use strict";

  const TELEMETRY_EVENTS = [
    {
      severity: "CRITICAL",
      sevClass: "sev-critical",
      source: "apache_access",
      summary: "GET /login?user=admin' UNION SELECT --",
      mitre: "SOC-SQLI-001 • T1190",
      activeStage: 1
    },
    {
      severity: "HIGH",
      sevClass: "sev-high",
      source: "OpenSSH_2k.log",
      summary: "12 failed auth bursts from 203.0.113.45 (120s)",
      mitre: "SOC-BRUTE-001 • T1110",
      activeStage: 2
    },
    {
      severity: "INFO",
      sevClass: "sev-info",
      source: "apache_access",
      summary: "Scanner UA nikto/2.1.6 -> /wp-login.php (404)",
      mitre: "SOC-SCAN-001 • T1595",
      activeStage: 3
    },
    {
      severity: "VERIFIED",
      sevClass: "sev-ok",
      source: "Linux_2k.log",
      summary: "Normalized + ReportLab Case PDF Export Ready",
      mitre: "SOC L1 Triage Complete",
      activeStage: 0
    }
  ];

  function initHeroVisual() {
    const rowsContainer = document.getElementById("telemetryRows");
    const stagePills = document.querySelectorAll("[data-pipeline-stage]");
    const pauseBtn = document.getElementById("telemetryPauseBtn");
    const consoleCard = document.getElementById("socConsoleCard");

    if (!rowsContainer || !stagePills.length) return;

    let activeIndex = 0;
    let isPaused = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timerId = null;

    function renderRows() {
      rowsContainer.textContent = "";
      TELEMETRY_EVENTS.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "telemetry-row" + (idx === activeIndex ? " is-highlighted" : "");

        const badge = document.createElement("span");
        badge.className = "sev-badge " + item.sevClass;
        badge.textContent = item.severity;

        const msg = document.createElement("span");
        msg.className = "telemetry-msg";
        msg.textContent = "[" + item.source + "] " + item.summary;

        const mitre = document.createElement("span");
        mitre.className = "telemetry-mitre";
        mitre.textContent = item.mitre;

        row.appendChild(badge);
        row.appendChild(msg);
        row.appendChild(mitre);
        rowsContainer.appendChild(row);
      });

      const currentStage = TELEMETRY_EVENTS[activeIndex].activeStage;
      stagePills.forEach((pill, idx) => {
        pill.classList.toggle("is-active", idx === currentStage);
      });
    }

    function updatePauseUI() {
      if (!pauseBtn || !consoleCard) return;
      consoleCard.classList.toggle("is-paused", isPaused);
      pauseBtn.textContent = isPaused ? "Resume" : "Pause";
      pauseBtn.setAttribute("aria-pressed", String(isPaused));
    }

    function startLoop() {
      if (timerId) window.clearInterval(timerId);
      if (isPaused) return;
      timerId = window.setInterval(() => {
        activeIndex = (activeIndex + 1) % TELEMETRY_EVENTS.length;
        renderRows();
      }, 2800);
    }

    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        isPaused = !isPaused;
        updatePauseUI();
        if (isPaused && timerId) {
          window.clearInterval(timerId);
          timerId = null;
        } else {
          startLoop();
        }
      });
    }

    stagePills.forEach((pill, idx) => {
      pill.addEventListener("click", () => {
        activeIndex = idx % TELEMETRY_EVENTS.length;
        renderRows();
      });
    });

    renderRows();
    updatePauseUI();
    startLoop();
  }

  window.initHeroVisual = initHeroVisual;
})();
