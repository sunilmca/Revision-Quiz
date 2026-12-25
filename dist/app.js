"use strict";
(() => {
  // src/dom.ts
  function element(id) {
    const node = document.getElementById(id);
    if (!node) throw new Error(`Missing element: ${id}`);
    return node;
  }

  // src/pin.ts
  var PIN_SALT = "AKJqp+yll4sOwmhPFeIGdg==";
  var PIN_HASH = "41MuCh9r98ValBN4xhwMu4CR9NB8r4x33Oj+Gx1605A=";
  var MASTER_PIN_HASH = "ePtF+pVDTizvXMAXraW6YEMK3PK0Nrg+v2mcVrqoh5c=";
  var PIN_SESSION_KEY = "revision-quiz-unlocked";
  var PIN_STORAGE_KEY = "revision-quiz-pin-record-v2";
  function bytesToBase64(bytes) {
    let binary = "";
    (bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)).forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary);
  }
  async function derivePinHash(pin, saltBase64 = PIN_SALT) {
    const salt = Uint8Array.from(atob(saltBase64), (char) => char.charCodeAt(0));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 12e4, hash: "SHA-256" }, key, 256);
    return bytesToBase64(bits);
  }
  function getPinRecord() {
    try {
      const stored = JSON.parse(localStorage.getItem(PIN_STORAGE_KEY) ?? "null");
      if (stored?.salt && stored?.hash) return stored;
    } catch (error) {
      console.warn("Could not read the saved PIN:", error);
    }
    return { salt: PIN_SALT, hash: PIN_HASH };
  }
  async function unlockQuiz(pin, record = getPinRecord()) {
    return await derivePinHash(pin, record.salt) === record.hash;
  }
  function initPinGate(onUnlock) {
    const moreMenu2 = element("more-menu");
    const pinForm = element("pin-form");
    const pinInput = element("pin-input");
    const pinError = element("pin-gate__error");
    const pinGate = element("pin-gate");
    const changePinModal = element("change-pin-modal");
    const changePinForm = element("change-pin-form");
    const changePinError = element("change-pin-error");
    element("btn-switch-pin").addEventListener("click", () => {
      sessionStorage.removeItem(PIN_SESSION_KEY);
      window.location.reload();
    });
    function closeChangePin() {
      changePinForm.reset();
      changePinError.textContent = "";
      changePinModal.hidden = true;
    }
    document.getElementById("btn-change-pin")?.addEventListener("click", () => {
      moreMenu2.hidden = true;
      element("btn-more-menu").classList.remove("more-menu--open");
      changePinModal.hidden = false;
      changePinForm.elements.namedItem("currentPin").focus();
    });
    element("btn-cancel-change-pin").addEventListener("click", closeChangePin);
    changePinForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      changePinError.textContent = "";
      const currentPin = changePinForm.elements.namedItem("currentPin").value;
      const newPin = changePinForm.elements.namedItem("newPin").value;
      const confirmPin = changePinForm.elements.namedItem("confirmPin").value;
      if (newPin.length !== 5 || !/^\d{5}$/.test(newPin)) {
        changePinError.textContent = "The new PIN must contain exactly five digits.";
        return;
      }
      if (newPin !== confirmPin) {
        changePinError.textContent = "The new PINs do not match.";
        return;
      }
      try {
        if (!await unlockQuiz(currentPin)) {
          changePinError.textContent = "Current PIN is incorrect.";
          return;
        }
        const saltBytes = crypto.getRandomValues(new Uint8Array(16));
        const salt = bytesToBase64(saltBytes);
        const hash = await derivePinHash(newPin, salt);
        localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify({ salt, hash }));
        closeChangePin();
        alert("PIN changed successfully for this browser.");
      } catch (error) {
        changePinError.textContent = "Unable to save the new PIN in this browser.";
        console.error(error);
      }
    });
    function startQuiz(role) {
      document.body.classList.remove("locked");
      pinGate.remove();
      void onUnlock(role);
    }
    const sessionRole = sessionStorage.getItem(PIN_SESSION_KEY);
    if (sessionRole === "regular" || sessionRole === "master") {
      startQuiz(sessionRole);
    } else {
      pinInput.focus();
      pinForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        pinError.textContent = "";
        const submit = pinForm.querySelector('button[type="submit"]');
        submit.disabled = true;
        try {
          const master = await derivePinHash(pinInput.value) === MASTER_PIN_HASH;
          if (master || await unlockQuiz(pinInput.value)) {
            const role = master ? "master" : "regular";
            sessionStorage.setItem(PIN_SESSION_KEY, role);
            startQuiz(role);
          } else {
            pinError.textContent = "Incorrect PIN.";
            pinInput.select();
          }
        } catch (error) {
          pinError.textContent = "Unable to verify the PIN in this browser.";
          console.error(error);
        } finally {
          submit.disabled = false;
        }
      });
    }
  }

  // src/render.ts
  function renderWrittenQuestion(item, number) {
    const card = document.createElement("fieldset");
    card.className = "written-question";
    card.id = item.id;
    card.innerHTML = `
        <legend class="written-question__prompt">${number}. ${escapeHtml(item.question)}</legend>
        ${renderQuestionContext(item.context)}
        <label class="written-question__label">
            Your answer${item.marks == null ? "" : ` (${escapeHtml(item.marks)} ${item.marks === 1 ? "mark" : "marks"})`}
            <textarea class="written-question__answer" rows="4"></textarea>
        </label>
        <details class="written-question__guide">
            <summary>${item.marks == null ? "Reveal model answer" : "Reveal marking guide"}</summary>
            <p class="written-question__model">${escapeHtml(item.answer)}</p>
            ${renderExplanationImage(item.explanationImage, item.explanationImageAlt)}
            <div class="written-question__visuals"></div>
            <div class="question__references">${referenceLinks(item.references, item.referenceLabel)}</div>
        </details>
    `;
    if (item.answerVisuals?.length) {
      const guide = card.querySelector(".written-question__guide");
      guide.addEventListener("toggle", () => {
        const visuals = card.querySelector(".written-question__visuals");
        if (guide.open && !visuals.childElementCount) {
          visuals.innerHTML = renderAnswerVisuals(item.answerVisuals);
        }
      });
    }
    return card;
  }
  function renderAnswerVisuals(visuals) {
    return visuals.map((visual) => {
      const src = getSafeExplanationImageSrc(visual.src);
      if (!src) return "";
      const source = visual.file ? referenceLinks([{
        file: visual.file,
        page: visual.page,
        label: visual.page ? `Lecture PDF p. ${visual.page}` : "Lecture PDF"
      }], "Source") : "";
      return `<figure class="written-question__visual">
            <a href="${escapeHtml(src)}" target="_blank" rel="noopener" aria-label="${escapeHtml(`Enlarge: ${visual.alt}`)}">
                <img class="written-question__visual-image" src="${escapeHtml(src)}" alt="${escapeHtml(visual.alt)}" loading="lazy">
            </a>
            <figcaption><strong>${visual.kind === "supplementary" ? "Supplementary teaching diagram" : "Lecture figure"}</strong>: ${escapeHtml(visual.caption)}<br>
                <a class="review-link" href="${escapeHtml(src)}" target="_blank" rel="noopener">Open full-size visual</a> ${source}
            </figcaption>
        </figure>`;
    }).join("");
  }
  function referenceLinks(references, prefix = "Review source") {
    return (references || []).map((reference) => {
      if (!reference?.file || !reference?.label) return "";
      try {
        const url = new URL(reference.file, document.baseURI);
        if (!["http:", "https:", "file:"].includes(url.protocol)) return "";
        if (reference.page) url.hash = `page=${reference.page}`;
        return `<a class="review-link" href="${escapeHtml(url.href)}" target="_blank" rel="noopener">${escapeHtml(prefix)}: ${escapeHtml(reference.label)}</a>`;
      } catch {
        return "";
      }
    }).join(" ");
  }
  function formatCodeTokens(text) {
    if (!text) return "";
    return text.replace(/([A-Z_]+(?:([A-Za-z0-9_,\s→=]+)))/g, "<code>$1</code>").replace(/([A-Za-z0-9_]+\s*→\s*[A-Za-z0-9_]+)/g, "<code>$1</code>").replace(/(se\.sportNO\s*=\s*sp\.sportNO)/g, "<code>$1</code>");
  }
  function renderQuestionCard(q, sectionId, displayQuestionNumber, existing) {
    const fs = document.createElement("fieldset");
    fs.className = "question";
    fs.id = q.id;
    fs.dataset.qid = q.id;
    fs.dataset.sectionId = sectionId;
    if (existing) {
      fs.classList.add("question--answered", existing.isCorrect ? "question--correct" : "question--wrong");
    }
    let optionsHtml = "";
    q.options.forEach((opt) => {
      let rowClass = "question-option";
      let markText = "";
      if (existing) {
        if (opt.key === existing.chosen) {
          if (existing.isCorrect) {
            rowClass += " question-option--correct";
            markText = "\u2713";
          } else {
            rowClass += " question-option--wrong";
            markText = "\u2715";
          }
        } else if (opt.key === existing.correctVal && !existing.isCorrect) {
          rowClass += " question-option--answer";
          markText = "\u2713 (Correct)";
        } else {
          rowClass += " question-option--dimmed";
        }
      }
      optionsHtml += `
            <label class="${rowClass}" data-key="${opt.key}">
                <input type="radio" name="${q.id}" value="${opt.key}" class="question-option__radio" ${existing ? "disabled" : ""} ${existing && existing.chosen === opt.key ? "checked" : ""}>
                <span class="question-option__key">${opt.key}</span>
                <span class="question-option__text">${opt.text}</span>
                <span class="question-option__mark">${markText}</span>
            </label>
        `;
    });
    fs.innerHTML = `
        ${renderQuestionContext(q.context)}
        <legend class="question__prompt"><span class="question__number">${displayQuestionNumber}.</span> ${q.question}</legend>
        <div class="question__options" role="radiogroup">
            ${optionsHtml}
        </div>
        <div class="feedback ${existing ? existing.isCorrect ? "feedback--correct" : "feedback--incorrect" : ""}" aria-live="polite">
                    ${existing ? renderFeedbackContent(existing.isCorrect, existing.correctVal, existing.correctText, existing.explanation, existing.explanationImage, existing.explanationImageAlt, existing.references, existing.referenceLabel) : ""}
        </div>
    `;
    return fs;
  }
  function renderQuestionContext(context) {
    if (!context?.type || !context?.title) return "";
    if (context.type === "table" && Array.isArray(context.columns) && Array.isArray(context.rows)) {
      const headings = context.columns.map((column) => `<th scope="col">${escapeHtml(column)}</th>`).join("");
      const rows = context.rows.map((row) => {
        const cells = row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("");
        return `<tr>${cells}</tr>`;
      }).join("");
      return `<aside class="question-context"><strong class="question-context__title">${escapeHtml(context.title)}</strong><table class="question-context__table"><thead><tr>${headings}</tr></thead><tbody>${rows}</tbody></table></aside>`;
    }
    if (context.type === "text" && context.content) {
      return `<aside class="question-context"><strong class="question-context__title">${escapeHtml(context.title)}</strong>${escapeHtml(context.content)}</aside>`;
    }
    return "";
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;"
    })[char] ?? char);
  }
  function getSafeExplanationImageSrc(source) {
    if (typeof source !== "string" || !source.trim()) return "";
    try {
      const url = new URL(source.trim(), document.baseURI);
      return ["http:", "https:", "file:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  }
  function renderExplanationImage(source, alt) {
    const src = getSafeExplanationImageSrc(source);
    if (!src) return "";
    const imageAlt = alt || "Explanation illustration";
    return `<div class="feedback__figure" tabindex="0" role="region" aria-label="Explanation diagram; scroll horizontally if needed"><img class="feedback__image" src="${escapeHtml(src)}" alt="${escapeHtml(imageAlt)}" loading="lazy"></div><a class="review-link" href="${escapeHtml(src)}" target="_blank" rel="noopener">Open full-size diagram</a>`;
  }
  function renderFeedbackContent(isCorrect, correctVal, correctText, explanation, explanationImage, explanationImageAlt, references, referenceLabel) {
    const summary = isCorrect ? `<strong>Correct.</strong>` : `<strong>Incorrect.</strong> Correct answer: <strong>${correctVal}. ${correctText}</strong>.`;
    const sourceLinks = referenceLinks(references, "Related reading");
    const details = (explanation ? `<span class="feedback__explanation"><strong>Explanation:</strong> ${explanation}</span>` : "") + (sourceLinks ? `<div class="question__references">${sourceLinks}</div>` : "") + renderExplanationImage(explanationImage, explanationImageAlt);
    return `<span class="feedback__summary" role="button" tabindex="0" aria-expanded="false">${summary}</span><div class="feedback__details">${details}</div>`;
  }
  function renderPracticalExercise(sec) {
    const wrap = document.createElement("div");
    wrap.className = "erd";
    let briefHtml = "";
    if (sec.brief && Array.isArray(sec.brief)) {
      briefHtml = sec.brief.map((p) => `<p>${p}</p>`).join("");
    }
    let solHtml = "";
    if (sec.solution) {
      const sol = sec.solution;
      const entList = sol.entities ? sol.entities.map((e) => `<li>${e}</li>`).join("") : "";
      solHtml = `
            <details class="erd__details">
                <summary>${sol.title || "Reveal solution"}</summary>
                <div class="erd__content">
                    ${sol.diagram ? `<pre class="erd__diagram">${sol.diagram}</pre>` : ""}
                    ${sol.legend ? `<p><strong>Legend:</strong> ${sol.legend}</p>` : ""}
                    ${entList ? `<ul class="erd__entities">${entList}</ul>` : ""}
                    ${sol.activeLoanLimits ? `<p>${sol.activeLoanLimits}</p>` : ""}
                    ${sol.references ? `<p class="erd__references">${sol.references}</p>` : ""}
                </div>
            </details>
        `;
    }
    wrap.innerHTML = briefHtml + solHtml;
    return wrap;
  }

  // src/quiz-data.ts
  async function fetchJson(path) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`Could not load ${path}: ${response.status}`);
    }
    return response.json();
  }
  async function loadQuizFromManifest() {
    const manifest = await fetchJson("quiz-manifest.json");
    if (!Array.isArray(manifest.sections)) {
      throw new Error("Invalid quiz manifest: missing sections array.");
    }
    const sections = await Promise.all(manifest.sections.map(async ({ file, subject = "SQL" }) => {
      if (!file) throw new Error("Invalid quiz manifest: section file is missing.");
      return { ...await fetchJson(file), subject };
    }));
    return { ...manifest, sections };
  }

  // src/quiz.ts
  var state = {
    quiz: null,
    userAnswers: {},
    // { questionId: { chosen, isCorrect, correctVal, explanation, explanationImage } }
    activeConcept: "",
    // empty until a test is selected, then "all" or section.id
    keyMap: {}
    // { questionId: { answer, explanation, explanationImage, explanationImageAlt, sectionId } }
  };
  var shellRelease = Date.parse("2026-12-20T14:00:00+08:00");
  var syncRelease = Date.parse("2026-12-26T14:30:00+08:00");
  var accessRole = "regular";
  var shellSections = /* @__PURE__ */ new Set(["os-sec-3", "os-sec-3-subjective"]);
  var syncSections = /* @__PURE__ */ new Set(["os-sec-4", "os-sec-4-subjective"]);
  var isLocked = (id) => accessRole !== "master" && shellSections.has(id) && Date.now() < shellRelease || accessRole !== "master" && syncSections.has(id) && Date.now() < syncRelease;
  var conceptSelect = element("concept-select");
  var subjectMenu = element("subject-menu");
  var conceptLabel = element("concept-label");
  var testPrompt = element("test-prompt");
  element("btn-select-test").addEventListener("click", (event) => {
    event.stopPropagation();
    subjectMenu.open = true;
    conceptSelect.querySelector("summary")?.focus();
  });
  var quizContent = element("quiz-content");
  var difficultyFilter = element("difficulty-filter");
  var difficultySelect = element("difficulty-select");
  var difficultyEmpty = element("difficulty-empty");
  var hudAnswered = element("hud-answered");
  var hudCorrect = element("hud-correct");
  var hudAccuracy = element("hud-accuracy");
  var hudProgressFill = element("hud-progress-fill");
  var scoreLegacy = element("score");
  var btnJumpNext = element("btn-jump-next");
  var btnRestart = element("btn-restart");
  var jsonFileInput = element("json-file-input");
  var resetModal = element("reset-modal");
  var btnCancelReset = element("btn-cancel-reset");
  var btnConfirmReset = element("btn-confirm-reset");
  var btnScrollTop = element("scroll-top");
  var resultsCard = element("quiz-results-card");
  var toastBanner = element("toast");
  var btnMoreMenu = element("btn-more-menu");
  var moreMenu = element("more-menu");
  var themeToggle = element("theme-toggle__legacy");
  function setTheme(isDark) {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    themeToggle.innerHTML = isDark ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z"/></svg>';
    themeToggle.title = isDark ? "Switch to light theme" : "Switch to dark theme";
    themeToggle.setAttribute("aria-label", themeToggle.title);
    localStorage.setItem("revision-quiz-theme", isDark ? "dark" : "light");
  }
  setTheme(localStorage.getItem("revision-quiz-theme") !== "light");
  themeToggle.addEventListener("click", () => setTheme(document.documentElement.dataset.theme !== "dark"));
  btnMoreMenu.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !moreMenu.hidden;
    moreMenu.hidden = isOpen;
    btnMoreMenu.classList.toggle("more-menu--open", !isOpen);
    btnMoreMenu.setAttribute("aria-expanded", String(!isOpen));
  });
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element && event.target.closest(".more-menu__anchor"))) {
      moreMenu.hidden = true;
      btnMoreMenu.classList.remove("more-menu--open");
      btnMoreMenu.setAttribute("aria-expanded", "false");
    }
  });
  function showToast(message) {
    toastBanner.textContent = message;
    toastBanner.classList.add("toast--visible");
    setTimeout(() => toastBanner.classList.remove("toast--visible"), 3e3);
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      resetModal.hidden = true;
    }
  });
  function loadQuizData(data, append = false) {
    if (!data || !data.sections || !Array.isArray(data.sections)) {
      alert("Invalid quiz JSON format: Missing sections array.");
      return;
    }
    if (append && state.quiz && Array.isArray(state.quiz.sections)) {
      state.quiz = {
        ...state.quiz,
        title: state.quiz.title || data.title,
        sections: [...state.quiz.sections, ...data.sections]
      };
    } else {
      state.quiz = data;
    }
    state.userAnswers = {};
    state.keyMap = {};
    state.quiz.sections.forEach((sec) => {
      if (sec.items && Array.isArray(sec.items)) {
        sec.items.forEach((item) => {
          if ("options" in item && item.question && item.answer) {
            state.keyMap[item.id] = {
              answer: item.answer,
              explanation: item.explanation || "",
              explanationImage: item.explanationImage || "",
              explanationImageAlt: item.explanationImageAlt || "",
              references: item.references || [],
              referenceLabel: item.referenceLabel || "Review source",
              sectionId: sec.id
            };
          }
        });
      }
    });
    updateHeaderTitle();
    populateConceptDropdown();
    renderQuiz();
    updateHUD();
    resultsCard.hidden = true;
    resultsCard.innerHTML = "";
  }
  function updateHeaderTitle() {
    document.title = "Revision Quiz";
  }
  function populateConceptDropdown() {
    const openSubjects = new Set(Array.from(conceptSelect.querySelectorAll(".subject-menu__subject[open]")).map((group) => group.querySelector("summary")?.textContent));
    conceptSelect.innerHTML = "";
    const subjectGroups = /* @__PURE__ */ new Map();
    const addOption = (subject, value, label) => {
      if (isLocked(value)) return;
      let group = subjectGroups.get(subject);
      if (!group) {
        group = document.createElement("details");
        group.className = "subject-menu__subject";
        group.open = openSubjects.has(subject);
        const title = document.createElement("summary");
        title.textContent = subject;
        group.appendChild(title);
        subjectGroups.set(subject, group);
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "subject-menu__option";
      button.dataset.concept = value;
      button.textContent = label;
      group.appendChild(button);
    };
    addOption("SQL", "subject:SQL", "All concepts");
    state.quiz?.sections.forEach((sec) => {
      const subject = sec.subject || "SQL";
      const qCount = sec.items?.filter((it) => it.question).length ?? 0;
      addOption(subject, sec.id, qCount > 0 ? `${sec.title} (${qCount} Qs)` : sec.title);
    });
    addOption("SQL", "__load_json__", "Load JSON\u2026");
    subjectGroups.forEach((group) => conceptSelect.appendChild(group));
    updateConceptTooltip();
  }
  function updateConceptTooltip() {
    const selected = Array.from(conceptSelect.querySelectorAll("[data-concept]")).find((button) => button.dataset.concept === state.activeConcept);
    const subject = selected?.closest("details")?.querySelector("summary")?.textContent;
    const label = selected ? `${subject || "SQL"} \xB7 ${selected.textContent}` : "Select a test";
    conceptLabel.querySelector(".quiz-header__select-text").textContent = label;
    conceptLabel.title = label;
    conceptSelect.querySelectorAll("[data-concept]").forEach((button) => {
      button.classList.toggle("subject-menu__option--active", button === selected);
      if (button === selected) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  }
  function renderQuiz() {
    element("difficulty-filter-home").appendChild(difficultyFilter);
    quizContent.innerHTML = "";
    const questionNumbers = /* @__PURE__ */ new Map();
    state.quiz?.sections.forEach((sec) => {
      const secEl = document.createElement("section");
      let writtenNumber = 0;
      secEl.id = sec.id;
      secEl.className = "quiz-section";
      secEl.dataset.sectionId = sec.id;
      secEl.dataset.subject = sec.subject || "SQL";
      let qCount = 0;
      if (sec.items) {
        sec.items.forEach((it) => {
          if (it.question) qCount++;
        });
      }
      const headEl = document.createElement("div");
      headEl.className = "quiz-section__header";
      headEl.innerHTML = `
            <h2 class="quiz-section__title">${sec.title}</h2>
            <span class="quiz-section__count">${qCount > 0 ? `${qCount} Questions` : "Practical"}</span>
        `;
      secEl.appendChild(headEl);
      const sectionReview = document.createElement("div");
      sectionReview.className = "quiz-section__references";
      sectionReview.innerHTML = referenceLinks(sec.references?.slice(0, 1), "Review this topic");
      secEl.appendChild(sectionReview);
      if (sec.scenario && !sec.items?.some((it) => it.type === "scenario")) {
        const scEl = document.createElement("aside");
        scEl.className = "quiz-section__scenario";
        scEl.innerHTML = `<strong>${sec.scenario.title}:</strong> ${formatCodeTokens(sec.scenario.content)}`;
        secEl.appendChild(scEl);
      }
      if (sec.items && Array.isArray(sec.items)) {
        sec.items.forEach((item) => {
          if (item.type === "scenario") {
            const scEl = document.createElement("aside");
            scEl.className = "quiz-section__scenario";
            scEl.id = item.id || "";
            scEl.innerHTML = `<strong>${item.title}:</strong> ${formatCodeTokens(item.content)}`;
            secEl.appendChild(scEl);
          } else if ("marks" in item) {
            const written = renderWrittenQuestion(item, ++writtenNumber);
            written.dataset.difficulty = item.difficulty || "unclassified";
            secEl.appendChild(written);
          } else if (item.question) {
            const subject = sec.subject || "SQL";
            const questionNumber = (questionNumbers.get(subject) ?? 0) + 1;
            questionNumbers.set(subject, questionNumber);
            const fsEl = renderQuestionCard(item, sec.id, questionNumber, state.userAnswers[item.id]);
            fsEl.dataset.difficulty = item.difficulty || "unclassified";
            secEl.appendChild(fsEl);
          }
        });
      }
      if (sec.type === "practical-exercise") {
        const erdEl = renderPracticalExercise(sec);
        secEl.appendChild(erdEl);
      }
      quizContent.appendChild(secEl);
    });
    applyConceptFilter();
  }
  function applyConceptFilter() {
    testPrompt.hidden = state.activeConcept !== "";
    const selectedSection = state.quiz?.sections.find((section) => section.id === state.activeConcept);
    const writtenOnly = selectedSection?.items?.some((item) => "marks" in item) && !selectedSection.items.some((item) => "options" in item);
    btnJumpNext.toggleAttribute("disabled", state.activeConcept === "" || Boolean(writtenOnly));
    btnRestart.toggleAttribute("disabled", state.activeConcept === "");
    const secBlocks = document.querySelectorAll(".quiz-section");
    secBlocks.forEach((sec) => {
      const activeSubject = state.activeConcept.startsWith("subject:") ? state.activeConcept.slice("subject:".length) : "";
      if (!isLocked(sec.dataset.sectionId || "") && (state.activeConcept === "all" || activeSubject && sec.dataset.subject === activeSubject || sec.dataset.sectionId === state.activeConcept)) {
        sec.hidden = false;
      } else {
        sec.hidden = true;
      }
    });
    const filterHeader = quizContent.querySelector(".quiz-section:not([hidden]) .quiz-section__header");
    const filterHost = filterHeader || element("difficulty-filter-home");
    if (difficultyFilter.parentElement !== filterHost) filterHost.appendChild(difficultyFilter);
    difficultyFilter.hidden = state.activeConcept === "" || !filterHeader;
    const questions = quizContent.querySelectorAll(".quiz-section:not([hidden]) .question, .quiz-section:not([hidden]) .written-question");
    questions.forEach((question) => {
      question.hidden = difficultySelect.value !== "all" && question.dataset.difficulty !== difficultySelect.value;
    });
    quizContent.querySelectorAll(".quiz-section:not([hidden])").forEach((section) => {
      const count = section.querySelector(".quiz-section__count");
      const sectionQuestions = section.querySelectorAll(".question, .written-question");
      if (count && sectionQuestions.length) {
        const shown = Array.from(sectionQuestions).filter((question) => !question.hidden).length;
        count.textContent = difficultySelect.value === "all" ? `${shown} Questions` : `${shown} of ${sectionQuestions.length} Questions`;
      }
    });
    if (questions.length && !Array.from(questions).some((question) => !question.hidden)) btnJumpNext.setAttribute("disabled", "");
    difficultyEmpty.hidden = state.activeConcept === "" || Array.from(questions).some((question) => !question.hidden) || questions.length === 0;
    resultsCard.hidden = true;
    updateHUD();
  }
  difficultySelect.addEventListener("change", applyConceptFilter);
  conceptSelect.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-concept]") : null;
    if (!button) return;
    if (button.dataset.concept === "__load_json__") {
      subjectMenu.open = false;
      jsonFileInput.click();
      return;
    }
    state.activeConcept = button.dataset.concept;
    subjectMenu.open = false;
    resultsCard.hidden = true;
    updateConceptTooltip();
    applyConceptFilter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !subjectMenu.contains(event.target)) subjectMenu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && subjectMenu.open) {
      subjectMenu.open = false;
      conceptLabel.focus();
    }
  });
  quizContent.addEventListener("change", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement) || t.type !== "radio") return;
    const qId = t.name;
    const fieldset = t.closest("fieldset");
    if (!fieldset || fieldset.classList.contains("question--answered")) return;
    const keyInfo = state.keyMap[qId];
    if (!keyInfo) return;
    const chosen = t.value;
    const correctVal = keyInfo.answer;
    const isCorrect = chosen === correctVal;
    const correctLabel = fieldset.querySelector(`.question-option[data-key="${correctVal}"]`);
    const correctText = correctLabel?.querySelector(".question-option__text")?.textContent?.trim() ?? "";
    state.userAnswers[qId] = {
      chosen,
      correctVal,
      correctText,
      isCorrect,
      explanation: keyInfo.explanation,
      explanationImage: keyInfo.explanationImage,
      explanationImageAlt: keyInfo.explanationImageAlt,
      references: keyInfo.references,
      referenceLabel: keyInfo.referenceLabel
    };
    fieldset.classList.add("question--answered", isCorrect ? "question--correct" : "question--wrong");
    fieldset.querySelectorAll(".question-option").forEach((row) => {
      const k = row.dataset.key;
      const mark = row.querySelector(".question-option__mark");
      if (!mark) return;
      if (k === chosen) {
        if (isCorrect) {
          row.classList.add("question-option--correct");
          mark.textContent = "\u2713";
        } else {
          row.classList.add("question-option--wrong");
          mark.textContent = "\u2715";
        }
      } else if (k === correctVal && !isCorrect) {
        row.classList.add("question-option--answer");
        mark.textContent = "\u2713 (Correct)";
      } else {
        row.classList.add("question-option--dimmed");
      }
    });
    fieldset.querySelectorAll('input[type="radio"]').forEach((r) => r.disabled = true);
    const feedbackEl = fieldset.querySelector(".feedback");
    if (feedbackEl) {
      feedbackEl.className = `feedback ${isCorrect ? "feedback--correct" : "feedback--incorrect"}`;
      feedbackEl.innerHTML = renderFeedbackContent(isCorrect, correctVal, correctText, keyInfo.explanation, keyInfo.explanationImage, keyInfo.explanationImageAlt, keyInfo.references, keyInfo.referenceLabel);
    }
    updateHUD();
  });
  quizContent.addEventListener("click", (e) => {
    const summary = e.target instanceof Element ? e.target.closest(".feedback__summary") : null;
    if (!summary) return;
    const feedback = summary.closest(".feedback");
    if (!feedback) return;
    const expanded = feedback.classList.toggle("feedback--expanded");
    summary.setAttribute("aria-expanded", String(expanded));
  });
  quizContent.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const summary = e.target instanceof Element ? e.target.closest(".feedback__summary") : null;
    if (!summary) return;
    e.preventDefault();
    summary.click();
  });
  quizContent.addEventListener("error", (event) => {
    if (event.target instanceof Element && event.target.matches(".feedback__image")) {
      event.target.closest(".feedback__figure")?.remove();
    }
  }, true);
  function updateHUD() {
    const activeQuestions = Array.from(quizContent.querySelectorAll(".quiz-section:not([hidden]) .question:not([hidden])")).map((question) => question.id);
    const total = activeQuestions.length;
    let answered = 0;
    let correct = 0;
    activeQuestions.forEach((id) => {
      if (state.userAnswers[id]) {
        answered++;
        if (state.userAnswers[id].isCorrect) correct++;
      }
    });
    const pct = total > 0 ? Math.round(answered / total * 100) : 0;
    const accPct = answered > 0 ? Math.round(correct / answered * 100) : 0;
    const writtenOnly = total === 0 && quizContent.querySelector(".quiz-section:not([hidden]) .written-question:not([hidden])");
    hudAnswered.textContent = writtenOnly ? "Self-assessed" : `${answered} / ${total}`;
    hudCorrect.hidden = Boolean(writtenOnly);
    hudAccuracy.hidden = Boolean(writtenOnly);
    hudCorrect.textContent = `${correct} correct`;
    hudAccuracy.textContent = `${accPct}%`;
    hudProgressFill.style.width = `${pct}%`;
    scoreLegacy.textContent = `${correct} correct \xB7 ${answered} of ${total} answered`;
    if (total > 0 && answered >= total) {
      renderResultsCard(total, correct, pct);
    }
  }
  function jumpToNext() {
    const selector = ".quiz-section:not([hidden]) .question:not([hidden]):not(.question--answered)";
    const next = document.querySelector(selector);
    if (next) {
      next.scrollIntoView({ behavior: "smooth", block: "center" });
      next.classList.add("question--highlighted");
      setTimeout(() => next.classList.remove("question--highlighted"), 1e3);
    } else {
      resultsCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
  btnJumpNext.addEventListener("click", jumpToNext);
  function renderResultsCard(total, correct, pct) {
    resultsCard.hidden = false;
    let sectionStatsHtml = "";
    state.quiz?.sections.forEach((sec) => {
      if (sec.type === "practical-exercise" || document.getElementById(sec.id)?.hidden) return;
      let secTotal = 0;
      let secCorrect = 0;
      sec.items?.forEach((it) => {
        if ("options" in it && it.question && !document.getElementById(it.id)?.hidden) {
          secTotal++;
          if (state.userAnswers[it.id]?.isCorrect) secCorrect++;
        }
      });
      if (secTotal > 0) {
        sectionStatsHtml += `
                <div class="results__stat">
                    <span>${sec.title}</span>
                    <span class="results__score">${secCorrect} / ${secTotal}</span>
                </div>
            `;
      }
    });
    resultsCard.innerHTML = `
        <h3 class="results__title">Quiz Completed: ${correct} / ${total} (${pct}%)</h3>
        <p class="results__subtitle">${pct >= 85 ? "Outstanding mastery of these concepts!" : pct >= 70 ? "Great job! Review any missed questions below." : "Good effort! Review the explanations above to strengthen tricky concepts."}</p>
        <div class="results__grid">
            ${sectionStatsHtml}
        </div>
        <div class="results__actions">
            <button type="button" class="button button--ghost" id="btn-review-wrong">Review Incorrect Answers</button>
            <button type="button" class="button button--primary" id="btn-results-reset">Restart Quiz</button>
        </div>
    `;
    element("btn-review-wrong")?.addEventListener("click", () => {
      const firstWrong = document.querySelector(".quiz-section:not([hidden]) .question.question--wrong:not([hidden])");
      if (firstWrong) {
        firstWrong.scrollIntoView({ behavior: "smooth", block: "center" });
        firstWrong.classList.add("question--highlighted");
        setTimeout(() => firstWrong.classList.remove("question--highlighted"), 1e3);
      } else {
        alert("All questions answered correctly!");
      }
    });
    element("btn-results-reset")?.addEventListener("click", () => {
      resetModal.hidden = false;
    });
  }
  btnRestart.addEventListener("click", () => {
    resetModal.hidden = false;
  });
  btnCancelReset.addEventListener("click", () => resetModal.hidden = true);
  resetModal.addEventListener("click", (e) => {
    if (e.target === resetModal) resetModal.hidden = true;
  });
  btnConfirmReset.addEventListener("click", () => {
    resetModal.hidden = true;
    doReset();
  });
  function doReset() {
    state.userAnswers = {};
    renderQuiz();
    updateHUD();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Quiz has been reset.");
  }
  jsonFileInput.addEventListener("change", () => {
    const file = jsonFileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        state.activeConcept = "all";
        loadQuizData(parsed, true);
        showToast(`Loaded "${parsed.title || file.name}" successfully!`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {
        alert("Failed to parse JSON file: " + (err instanceof Error ? err.message : String(err)));
      }
    };
    reader.readAsText(file);
    jsonFileInput.value = "";
  });
  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      btnScrollTop.classList.add("scroll-top--visible");
    } else {
      btnScrollTop.classList.remove("scroll-top--visible");
    }
  });
  btnScrollTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  async function initQuiz(role) {
    accessRole = role;
    if (role === "regular" && Date.now() < shellRelease) {
      setTimeout(() => {
        populateConceptDropdown();
        applyConceptFilter();
      }, shellRelease - Date.now());
    }
    if (role !== "master" && Date.now() < syncRelease) {
      setTimeout(() => {
        populateConceptDropdown();
        applyConceptFilter();
      }, syncRelease - Date.now());
    }
    try {
      loadQuizData(await loadQuizFromManifest());
    } catch (err) {
      console.warn("Could not load the quiz manifest; using bundled fallback:", err);
      if (window.DEFAULT_QUIZ_DATA) {
        loadQuizData(window.DEFAULT_QUIZ_DATA);
      } else {
        document.title = "Revision Quiz";
      }
    }
  }

  // src/main.ts
  initPinGate(initQuiz);
})();
