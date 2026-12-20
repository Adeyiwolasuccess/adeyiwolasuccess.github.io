/**
 * Success Adeyiwola — Portfolio Interactive Logic
 * AW Media-Inspired Motion + Live ML Telemetry Simulators
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. Cursor-Tracked Ambient Light, Specular Card Sheen & CTA Glass Lens
     ======================================================================== */
  const cursorLight = document.getElementById("cursorLight");
  const sheenCards = document.querySelectorAll(".sheen-card");
  const ctaLensArea = document.getElementById("ctaLensArea");
  const ctaLens = document.getElementById("ctaLens");

  window.addEventListener(
    "pointermove",
    (e) => {
      if (cursorLight) {
        cursorLight.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      sheenCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (
          e.clientY >= rect.top - 100 &&
          e.clientY <= rect.bottom + 100 &&
          e.clientX >= rect.left - 100 &&
          e.clientX <= rect.right + 100
        ) {
          const mx = ((e.clientX - rect.left) / rect.width) * 100;
          const my = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mx", `${mx.toFixed(1)}%`);
          card.style.setProperty("--my", `${my.toFixed(1)}%`);
        }
      });

      if (ctaLensArea && ctaLens) {
        const rect = ctaLensArea.getBoundingClientRect();
        if (e.clientY >= rect.top - 80 && e.clientY <= rect.bottom + 80) {
          const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.35;
          const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.35;
          ctaLens.style.transform = `translate(calc(-50% + ${offsetX.toFixed(1)}px), calc(-50% + ${offsetY.toFixed(1)}px))`;
        }
      }
    },
    { passive: true }
  );

  /* ========================================================================
     2. Mobile Navigation Drawer
     ======================================================================== */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  /* ========================================================================
     3. Word-by-Word Contrast Scrub ([data-scrub]) & 01–05 Process Reel
     ======================================================================== */
  const scrubElements = document.querySelectorAll("[data-scrub]");

  scrubElements.forEach((el) => {
    // Wrap text nodes in <span class="w"> while preserving child elements like .g-underline
    const tokens = el.innerHTML.trim().split(/(\s+|<[^>]+>.*?<\/[^>]+>)/g);
    el.innerHTML = tokens
      .map((tok) => {
        if (!tok || /^\s+$/.test(tok)) return tok;
        return `<span class="w">${tok}</span>`;
      })
      .join("");
  });

  const stepCards = document.querySelectorAll(".step[data-step]");
  const stepCounter = document.getElementById("stepCounter");
  const stepProgressFill = document.getElementById("stepProgressFill");
  const tiltDevice = document.getElementById("tiltDevice");
  const stackCards = document.querySelectorAll(".stack-card");

  function onScrollUpdate() {
    const vh = window.innerHeight;

    // 1. Word scrub illumination
    scrubElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const words = el.querySelectorAll(".w");
      const progress = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (rect.height + vh * 0.28)));
      const litCount = Math.floor(progress * words.length);
      words.forEach((w, idx) => {
        if (idx <= litCount) {
          w.classList.add("lit");
        } else {
          w.classList.remove("lit");
        }
      });
    });

    // 2. 3D Perspective Browser tilt flatten
    if (tiltDevice) {
      const rect = tiltDevice.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.65)));
      const rotateX = (1 - progress) * 8;
      const scale = 0.96 + progress * 0.04;
      tiltDevice.style.transform = `perspective(1800px) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    }

    // 3. Process 01–05 sticky reel counter
    if (stepCards.length && stepCounter && stepProgressFill) {
      let activeIndex = 0;
      stepCards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < vh * 0.58) {
          activeIndex = idx;
        }
      });

      stepCards.forEach((card, idx) => {
        card.classList.toggle("active", idx === activeIndex);
      });

      const stepCode = stepCards[activeIndex].getAttribute("data-step") || "01";
      stepCounter.textContent = stepCode;
      stepProgressFill.style.width = `${((activeIndex + 1) / stepCards.length) * 100}%`;
    }

    // 4. Sticky stacking deck scale & dim (AW Media Case Studies effect)
    if (stackCards.length > 1) {
      stackCards.forEach((card, idx) => {
        if (idx === stackCards.length - 1 || window.innerWidth <= 720) {
          card.style.transform = "";
          card.style.filter = "";
          return;
        }
        const nextCard = stackCards[idx + 1];
        const cardRect = card.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, (cardRect.bottom - nextRect.top) / cardRect.height));
        const scale = 1 - overlap * 0.055;
        const brightness = 1 - overlap * 0.45;
        card.style.transform = `scale(${scale.toFixed(3)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      });
    }
  }

  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  onScrollUpdate();

  /* ========================================================================
     4. Built Device URL Switcher (FastAPI /predict <-> Streamlit App)
     ======================================================================== */
  const deviceTabs = document.querySelectorAll("[data-device-tab]");
  const screenFastapi = document.getElementById("screenFastapi");
  const screenStreamlit = document.getElementById("screenStreamlit");
  const deviceRepoLink = document.getElementById("deviceRepoLink");

  deviceTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-device-tab");
      deviceTabs.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      if (target === "streamlit") {
        screenFastapi.hidden = true;
        screenStreamlit.hidden = false;
        if (deviceRepoLink) {
          deviceRepoLink.href = "https://github.com/Adeyiwolasuccess/diabetes-risk-predictor";
        }
      } else {
        screenFastapi.hidden = false;
        screenStreamlit.hidden = true;
        if (deviceRepoLink) {
          deviceRepoLink.href = "https://github.com/Adeyiwolasuccess/churn-mlops";
        }
      }
    });
  });

  /* ========================================================================
     5. Interactive FastAPI /predict Simulator (churn-mlops)
     ======================================================================== */
  const inputTransCt = document.getElementById("inputTransCt");
  const inputUtil = document.getElementById("inputUtil");
  const inputInactive = document.getElementById("inputInactive");
  const inputSegment = document.getElementById("inputSegment");

  const valTransCt = document.getElementById("valTransCt");
  const valUtil = document.getElementById("valUtil");
  const valInactive = document.getElementById("valInactive");

  const apiProbNumber = document.getElementById("apiProbNumber");
  const apiRiskBadge = document.getElementById("apiRiskBadge");
  const apiGaugeFill = document.getElementById("apiGaugeFill");
  const apiRequestJson = document.getElementById("apiRequestJson");
  const apiResponseJson = document.getElementById("apiResponseJson");

  const presetChips = document.querySelectorAll("[data-preset]");
  const apiModeBtns = document.querySelectorAll("[data-api-mode]");
  const resetSandboxBtn = document.getElementById("resetSandboxBtn");

  let currentApiMode = "audited";

  const presets = {
    "at-risk": { trans: 34, util: 8, inactive: 4, segment: "seg_dormant" },
    loyal: { trans: 96, util: 62, inactive: 1, segment: "seg_revolver" },
    borderline: { trans: 54, util: 24, inactive: 3, segment: "seg_new" }
  };

  const segmentAdjustments = {
    seg_dormant: { id: 2, name: "Low-Utilization Attrition-Prone", delta: 0.16 },
    seg_transactor: { id: 1, name: "High-Spend Transactors", delta: -0.14 },
    seg_revolver: { id: 3, name: "Steady Revolving Balances", delta: -0.18 },
    seg_new: { id: 4, name: "Early-Tenure Onboarding", delta: 0.04 },
    seg_premium: { id: 5, name: "Multi-Product High-Limit", delta: -0.09 },
    seg_atrisk_contact: { id: 6, name: "High Support-Contact Churners", delta: 0.22 }
  };

  function updateApiSimulation() {
    if (!inputTransCt) return;
    const transCt = parseInt(inputTransCt.value, 10);
    const utilPct = parseInt(inputUtil.value, 10);
    const utilRatio = +(utilPct / 100).toFixed(2);
    const inactiveMos = parseInt(inputInactive.value, 10);
    const segKey = inputSegment.value;
    const segInfo = segmentAdjustments[segKey] || segmentAdjustments.seg_dormant;

    valTransCt.textContent = `${transCt} txns`;
    valUtil.textContent = utilRatio.toFixed(2);
    valInactive.textContent = `${inactiveMos} mos`;

    let score = 0.48;
    score += (65 - transCt) * 0.0052;
    if (utilRatio < 0.15) {
      score += (0.15 - utilRatio) * 1.15;
    } else {
      score -= (utilRatio - 0.15) * 0.22;
    }
    score += (inactiveMos - 2) * 0.075;
    score += segInfo.delta;

    if (currentApiMode === "raw") {
      score = score > 0.5 ? Math.min(0.985, score * 1.14) : Math.max(0.015, score * 0.82);
    } else {
      score = Math.min(0.94, Math.max(0.04, score));
    }

    const probPct = (score * 100).toFixed(1);
    const prediction = score >= 0.5 ? 1 : 0;

    apiProbNumber.textContent = `${probPct}%`;
    apiGaugeFill.style.width = `${probPct}%`;

    let riskTier = "LOW ATTRITION RISK";
    if (score >= 0.65) {
      riskTier = "HIGH ATTRITION RISK";
    } else if (score >= 0.4) {
      riskTier = "MODERATE ATTRITION RISK";
    }
    apiRiskBadge.textContent = riskTier;

    const reqPayload = {
      endpoint: "POST /predict",
      features: {
        total_trans_ct: transCt,
        avg_utilization_ratio: utilRatio,
        months_inactive_12_mon: inactiveMos,
        kmeans_cluster: segInfo.id,
        segment: segInfo.name
      }
    };

    const resPayload = {
      status: "200 OK",
      churn_prediction: prediction,
      churn_probability: +score.toFixed(4),
      risk_tier: riskTier,
      pipeline: {
        manager: "uv",
        preprocess: "fit_apply_separated",
        cv_roc_auc: currentApiMode === "audited" ? 0.918 : 0.989
      }
    };

    apiRequestJson.textContent = JSON.stringify(reqPayload, null, 2);
    apiResponseJson.textContent = JSON.stringify(resPayload, null, 2);
  }

  [inputTransCt, inputUtil, inputInactive, inputSegment].forEach((el) => {
    if (el) {
      el.addEventListener("input", () => {
        presetChips.forEach((p) => p.classList.remove("active"));
        updateApiSimulation();
      });
    }
  });

  presetChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const preset = presets[chip.getAttribute("data-preset")];
      if (!preset) return;
      presetChips.forEach((p) => p.classList.remove("active"));
      chip.classList.add("active");

      inputTransCt.value = preset.trans;
      inputUtil.value = preset.util;
      inputInactive.value = preset.inactive;
      inputSegment.value = preset.segment;
      updateApiSimulation();
    });
  });

  apiModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentApiMode = btn.getAttribute("data-api-mode") || "audited";
      apiModeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateApiSimulation();
    });
  });

  if (resetSandboxBtn) {
    resetSandboxBtn.addEventListener("click", () => {
      const firstChip = document.querySelector('[data-preset="at-risk"]');
      if (firstChip) firstChip.click();
    });
  }

  updateApiSimulation();

  /* ========================================================================
     6. Stack Card 01: Churn Leakage Audit Switcher
     ======================================================================== */
  const churnStates = {
    audited: {
      configName: "Retrained (Top 2 Features Removed)",
      aucVal: "0.918",
      barAucText: "0.918 / 1.000",
      barAucWidth: "91.8%",
      barAccText: "92.4% (Cautious Generalization)",
      barAccWidth: "92.4%",
      barF1Text: "0.812",
      barF1Width: "81.2%",
      insight:
        "Investigated the near-perfect 0.989 AUC for leakage by retraining without the two strongest features, lowering ROC AUC to 0.918 and guiding cautious model interpretation."
    },
    full: {
      configName: "Selected Random Forest (All Features)",
      aucVal: "0.989",
      barAucText: "0.989 / 1.000",
      barAucWidth: "98.9%",
      barAccText: "96.1% (vs. 4 Classifiers)",
      barAccWidth: "96.1%",
      barF1Text: "0.871",
      barF1Width: "87.1%",
      insight:
        "Compared four classifiers with 5-fold cross-validation against a dummy baseline across 10,127 banking customer records; Random Forest reached 96.1% accuracy, 0.871 F1, and 0.989 ROC AUC."
    },
    baseline: {
      configName: "Stratified Dummy Baseline Reference",
      aucVal: "0.500",
      barAucText: "0.500 / 1.000",
      barAucWidth: "50%",
      barAccText: "83.9% (Majority Class Trap)",
      barAccWidth: "83.9%",
      barF1Text: "0.000",
      barF1Width: "4%",
      insight:
        "Validating against a dummy baseline proves that raw accuracy (~84%) is deceptive on imbalanced churn data—our 0.871 F1 and 0.918–0.989 ROC AUC represent true predictive lift."
    }
  };

  const churnButtons = document.querySelectorAll("[data-churn-view]");
  const churnConfigName = document.getElementById("churnConfigName");
  const churnAucVal = document.getElementById("churnAucVal");
  const barAucText = document.getElementById("barAucText");
  const barAucFill = document.getElementById("barAucFill");
  const barAccText = document.getElementById("barAccText");
  const barAccFill = document.getElementById("barAccFill");
  const barF1Text = document.getElementById("barF1Text");
  const barF1Fill = document.getElementById("barF1Fill");
  const churnInsightText = document.getElementById("churnInsightText");

  churnButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = churnStates[btn.getAttribute("data-churn-view")];
      if (!data) return;
      churnButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      churnConfigName.textContent = data.configName;
      churnAucVal.textContent = data.aucVal;
      barAucText.textContent = data.barAucText;
      barAucFill.style.width = data.barAucWidth;
      barAccText.textContent = data.barAccText;
      barAccFill.style.width = data.barAccWidth;
      barF1Text.textContent = data.barF1Text;
      barF1Fill.style.width = data.barF1Width;
      churnInsightText.textContent = data.insight;
    });
  });

  /* ========================================================================
     7. Stack Card 03: Codveda 6-Project Suite Selector
     ======================================================================== */
  const codvedaData = {
    housing: {
      domainTag: "REGRESSION & EDA // 506 BOSTON HOUSING ROWS",
      bars: [
        { label: "Random Forest Regressor (Test R²)", val: "0.89", width: "89%" },
        { label: "Random Forest (5-Fold CV Mean R²)", val: "0.87", width: "87%" },
        { label: "Linear Regression Baseline (R²)", val: "0.69", width: "69%" }
      ],
      footer: "+0.20 R² lift over Linear Regression baseline · Verified via 5-fold CV"
    },
    retail: {
      domainTag: "TIME SERIES // US RETAIL SALES (1992–2026)",
      bars: [
        { label: "SARIMA Rolling-Origin Out-of-Sample Fit", val: "Validated", width: "92%" },
        { label: "Holt-Winters Seasonal Exponential Smoothing", val: "Benchmarked", width: "88%" },
        { label: "Seasonal Naive Baseline Reference", val: "Baseline", width: "64%" }
      ],
      footer: "Seasonal decomposition & ADF stationarity tests · Rolling-origin validated"
    },
    nlp: {
      domainTag: "NLP SENTIMENT // 732 POSTS (191 LABELS → 3 CLASSES)",
      bars: [
        { label: "TF-IDF Sentiment Classifier Accuracy", val: "86.0%", width: "86%" },
        { label: "Majority Polarity Baseline Accuracy", val: "67.0%", width: "67%" },
        { label: "Honest Neutral Class F1 Documentation", val: "0.21 F1", width: "21%" }
      ],
      footer: "84–86% accuracy vs. 67% baseline · Weak Neutral class (F1 0.14–0.21) reported honestly"
    },
    scraping: {
      domainTag: "WEB SCRAPING // REQUESTS & BEAUTIFULSOUP",
      bars: [
        { label: "Scraped Book Catalog Dataset (CSV & JSON)", val: "1,000 books", width: "100%" },
        { label: "Scraped Quote & Author Dataset (CSV & JSON)", val: "100 quotes", width: "82%" },
        { label: "Schema & Clean Export Integrity", val: "100%", width: "100%" }
      ],
      footer: "1,000 books & 100 quotes collected into clean CSV and JSON datasets"
    }
  };

  const codvedaBtns = document.querySelectorAll("[data-codveda]");
  const cDomainTag = document.getElementById("cDomainTag");
  const cBarsContainer = document.getElementById("cBarsContainer");
  const cVizFooter = document.getElementById("cVizFooter");

  codvedaBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = codvedaData[btn.getAttribute("data-codveda")];
      if (!item) return;
      codvedaBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cDomainTag.textContent = item.domainTag;
      cBarsContainer.innerHTML = item.bars
        .map(
          (bar) => `
          <div class="si-bar-row">
            <div class="si-bar-meta mono">
              <span>${bar.label}</span>
              <strong>${bar.val}</strong>
            </div>
            <div class="si-track"><div class="si-fill" style="width: ${bar.width}"></div></div>
          </div>
        `
        )
        .join("");
      cVizFooter.textContent = item.footer;
    });
  });

  /* ========================================================================
     8. Copy to Clipboard & Toast Notification
     ======================================================================== */
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(`Copied: ${val}`);
      }
    });
  });

  /* ========================================================================
     9. Horizontal Project Rail (Prev/Next + Mouse Drag)
     ======================================================================== */
  const projectRail = document.getElementById("projectRail");
  const railPrev = document.getElementById("railPrev");
  const railNext = document.getElementById("railNext");

  if (projectRail && railPrev && railNext) {
    railPrev.addEventListener("click", () => {
      projectRail.scrollBy({ left: -340, behavior: "smooth" });
    });
    railNext.addEventListener("click", () => {
      projectRail.scrollBy({ left: 340, behavior: "smooth" });
    });

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    projectRail.addEventListener("mousedown", (e) => {
      isDown = true;
      projectRail.classList.add("dragging");
      startX = e.pageX - projectRail.offsetLeft;
      scrollLeft = projectRail.scrollLeft;
    });
    window.addEventListener("mouseup", () => {
      isDown = false;
      projectRail.classList.remove("dragging");
    });
    projectRail.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - projectRail.offsetLeft;
      const walk = (x - startX) * 1.4;
      projectRail.scrollLeft = scrollLeft - walk;
    });
  }

  /* ========================================================================
     10. Custom Magnetic Glass Cursor Orb (.cursor-ring)
     ======================================================================== */
  const cursorRing = document.getElementById("cursorRing");
  const cursorRingText = document.getElementById("cursorRingText");
  let ringActive = false;

  if (cursorRing && cursorRingText) {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (ringActive) {
          cursorRing.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(1)`;
        }
      },
      { passive: true }
    );

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("pointerenter", (e) => {
        ringActive = true;
        cursorRingText.textContent = el.getAttribute("data-cursor") || "↗";
        cursorRing.classList.add("active");
        cursorRing.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(1)`;
      });
      el.addEventListener("pointerleave", () => {
        ringActive = false;
        cursorRing.classList.remove("active");
      });
    });
  }

  /* ========================================================================
     11. Technical Post-Mortems & Architecture Reader Modal (#notes)
     ======================================================================== */
  const notesContent = {
    leakage: {
      tag: "MODEL VALIDATION · CHURN CAPSTONE",
      title: "Why a 0.989 ROC AUC Was a Warning Sign: Auditing Target Leakage on 10,127 Banking Records",
      repo: "https://github.com/Adeyiwolasuccess/churn-mlops",
      body: `
        <p>In my Credit Card Customer Churn Capstone (10,127 banking customer records), I first conducted SQL-based exploratory data analysis, engineered behavioral features, and segmented the customer base into <strong>6 clusters using K-Means</strong>.</p>
        <p>When comparing four classifiers with 5-fold cross-validation against a dummy baseline, our selected Random Forest reached <strong>96.1% accuracy, 0.871 F1-score, and 0.989 ROC AUC</strong>.</p>
        <p><strong>The Investigation:</strong> In real-world tabular banking data, a 0.989 ROC AUC often indicates that one or two features sit temporally too close to the churn event itself (e.g., immediate pre-closure transaction drops). Rather than taking 0.989 at face value, I retrained the pipeline without the two strongest features.</p>
        <p><strong>The Result:</strong> Removing those two dominant features lowered ROC AUC to <strong>0.918</strong>—confirming that while the broader feature set still held genuine discriminative power, production expectations should be anchored cautiously around 0.918 rather than 0.989.</p>
      `
    },
    mlops: {
      tag: "BACKEND ARCHITECTURE · CHURN-MLOPS",
      title: "Killing the Dead Notebook: Packaging scikit-learn Pipelines with uv & FastAPI",
      repo: "https://github.com/Adeyiwolasuccess/churn-mlops",
      body: `
        <p>Leading a team of six backend engineers at an EdTech platform taught me why most data science notebooks never reach production: preprocessing state (imputers, scalers, encoders) is coupled directly to training cells.</p>
        <p><strong>The Refactoring Architecture:</strong> To turn the Credit Card Churn notebook into a production service (<code>github.com/Adeyiwolasuccess/churn-mlops</code>), I rebuilt the project as a deployable Python package managed with <strong><code>uv</code></strong> for deterministic dependency locking.</p>
        <p><strong>Fit/Apply Separation:</strong> I separated the preprocessing pipeline into explicit <code>fit</code> (offline training artifact generation) and <code>apply</code> (stateless inference transformation) stages, then exposed real-time scoring through a typed <strong><code>FastAPI /predict</code></strong> endpoint.</p>
      `
    },
    nlp: {
      tag: "EMPIRICAL HONESTY · 732 SOCIAL MEDIA POSTS",
      title: "Reporting Weak Classes Honestly: What a 0.14–0.21 Neutral F1 Teaches About Social Media NLP",
      repo: "https://github.com/Adeyiwolasuccess/Codveda_Internship",
      body: `
        <p>During my Data Science Internship at Codveda Technologies, I built an NLP sentiment classifier on 732 social media posts that originally contained <strong>191 fine-grained emotion labels</strong>.</p>
        <p><strong>Taxonomy &amp; Baseline Lift:</strong> After consolidating the 191 emotion tags into 3 core polarity classes (Positive, Negative, Neutral), I compared TF-IDF models with NLTK preprocessing. The models reached <strong>84–86% overall accuracy</strong> against a <strong>67% majority baseline</strong> (+19% lift).</p>
        <p><strong>Why Documenting Weak Classes Matters:</strong> Despite strong headline accuracy, per-class inspection revealed that the minority <strong>Neutral class only achieved 0.14–0.21 F1-score</strong>. Documenting that limitation explicitly in the notebook ensures downstream consumers know where class imbalance affects predictions.</p>
      `
    }
  };

  const noteModal = document.getElementById("noteModal");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalRepoBtn = document.getElementById("modalRepoBtn");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalDoneBtn = document.getElementById("modalDoneBtn");

  function openNoteModal(key) {
    const note = notesContent[key];
    if (!note || !noteModal) return;
    modalTag.textContent = note.tag;
    modalTitle.textContent = note.title;
    modalBody.innerHTML = note.body;
    if (modalRepoBtn) modalRepoBtn.href = note.repo;
    noteModal.hidden = false;
  }

  function closeNoteModal() {
    if (noteModal) noteModal.hidden = true;
  }

  document.querySelectorAll("[data-note]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openNoteModal(el.getAttribute("data-note"));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeNoteModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeNoteModal);
  if (noteModal) {
    noteModal.addEventListener("click", (e) => {
      if (e.target === noteModal) closeNoteModal();
    });
  }
});
