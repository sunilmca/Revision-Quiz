import { referenceLinks, formatCodeTokens, renderQuestionCard, renderFeedbackContent, renderPracticalExercise, renderWrittenQuestion } from "./render";
import { loadQuizFromManifest } from "./quiz-data";
import { element } from "./dom";
import type { Quiz, Answer, AnswerKey } from "./types";

// State management
const state: { quiz: Quiz | null; userAnswers: Record<string, Answer>; activeConcept: string; keyMap: Record<string, AnswerKey> } = {
    quiz: null,
    userAnswers: {},     // { questionId: { chosen, isCorrect, correctVal, explanation, explanationImage } }
    activeConcept: "", // empty until a test is selected, then "all" or section.id
    keyMap: {}           // { questionId: { answer, explanation, explanationImage, explanationImageAlt, sectionId } }
};
const shellRelease = Date.parse('2026-12-20T14:00:00+08:00');
const syncRelease = Date.parse('2026-12-27T14:30:00+08:00');
let accessRole: 'regular' | 'master' = 'regular';
const shellSections = new Set(['os-sec-3', 'os-sec-3-subjective']);
const syncSections = new Set(['os-sec-4', 'os-sec-4-subjective']);
const isLocked = (id: string) =>
    (accessRole !== 'master' && shellSections.has(id) && Date.now() < shellRelease) ||
    (accessRole !== 'master' && syncSections.has(id) && Date.now() < syncRelease);

// DOM elements
const conceptSelect = element('concept-select');
const subjectMenu = element<HTMLDetailsElement>('subject-menu');
const conceptLabel = element('concept-label');
const testPrompt = element('test-prompt');
element('btn-select-test').addEventListener('click', event => {
    event.stopPropagation();
    subjectMenu.open = true;
    conceptSelect.querySelector<HTMLElement>('summary')?.focus();
});
const quizContent = element('quiz-content');
const difficultyFilter = element('difficulty-filter');
const difficultySelect = element<HTMLSelectElement>('difficulty-select');
const difficultyEmpty = element('difficulty-empty');
const hudAnswered = element('hud-answered');
const hudCorrect = element('hud-correct');
const hudAccuracy = element('hud-accuracy');
const hudProgressFill = element('hud-progress-fill');
const scoreLegacy = element('score');
const btnJumpNext = element('btn-jump-next');
const btnRestart = element('btn-restart');
const jsonFileInput = element<HTMLInputElement>('json-file-input');
const resetModal = element('reset-modal');
const btnCancelReset = element('btn-cancel-reset');
const btnConfirmReset = element('btn-confirm-reset');
const btnScrollTop = element('scroll-top');
const resultsCard = element('quiz-results-card');
const toastBanner = element('toast');
const btnMoreMenu = element('btn-more-menu');
const moreMenu = element('more-menu');
const themeToggle = element('theme-toggle__legacy');

function setTheme(isDark: boolean) {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    themeToggle.innerHTML = isDark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z"/></svg>';
    themeToggle.title = isDark ? 'Switch to light theme' : 'Switch to dark theme';
    themeToggle.setAttribute('aria-label', themeToggle.title);
    localStorage.setItem('revision-quiz-theme', isDark ? 'dark' : 'light');
}

setTheme(localStorage.getItem('revision-quiz-theme') !== 'light');
themeToggle.addEventListener('click', () => setTheme(document.documentElement.dataset.theme !== 'dark'));

btnMoreMenu.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = !moreMenu.hidden;
    moreMenu.hidden = isOpen;
    btnMoreMenu.classList.toggle('more-menu--open', !isOpen);
    btnMoreMenu.setAttribute('aria-expanded', String(!isOpen));
});

document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element && event.target.closest('.more-menu__anchor'))) {
        moreMenu.hidden = true;
        btnMoreMenu.classList.remove('more-menu--open');
        btnMoreMenu.setAttribute('aria-expanded', 'false');
    }
});

function showToast(message: string) {
    toastBanner.textContent = message;
    toastBanner.classList.add('toast--visible');
    setTimeout(() => toastBanner.classList.remove('toast--visible'), 3000);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        resetModal.hidden = true;
    }
});

// Initialize quiz from JSON
function loadQuizData(data: Quiz, append = false) {
    if (!data || !data.sections || !Array.isArray(data.sections)) {
        alert('Invalid quiz JSON format: Missing sections array.');
        return;
    }

    // Loading a file adds its sections to the current quiz. The initial
    // built-in quiz still replaces the empty state as before.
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

    // Build keyMap for fast scoring
    state.quiz.sections.forEach(sec => {
        if (sec.items && Array.isArray(sec.items)) {
            sec.items.forEach(item => {
                if ('options' in item && item.question && item.answer) {
                    state.keyMap[item.id] = {
                        answer: item.answer,
                        explanation: item.explanation || '',
                        explanationImage: item.explanationImage || '',
                        explanationImageAlt: item.explanationImageAlt || '',
                        references: item.references || [],
                        referenceLabel: item.referenceLabel || 'Review source',
                        sectionId: sec.id
                    };
                }
            });
        }
    });

    // Update header title based on active concept
    updateHeaderTitle();

    // Populate Concept Dropdown
    populateConceptDropdown();

    // Render all sections & questions
    renderQuiz();

    // Reset HUD
    updateHUD();

    resultsCard.hidden = true;
    resultsCard.innerHTML = '';
}

// Keep the application title consistent regardless of the selected concept.
function updateHeaderTitle() {
    document.title = 'Revision Quiz';
}

// Populate Concept Dropdown from JSON sections
function populateConceptDropdown() {
    const openSubjects = new Set(Array.from(conceptSelect.querySelectorAll<HTMLDetailsElement>('.subject-menu__subject[open]'))
        .map(group => group.querySelector('summary')?.textContent));
    conceptSelect.innerHTML = '';
    const subjectGroups = new Map<string, HTMLDetailsElement>();
    const addOption = (subject: string, value: string, label: string) => {
        if (isLocked(value)) return;
        let group = subjectGroups.get(subject);
        if (!group) {
            group = document.createElement('details');
            group.className = 'subject-menu__subject';
            group.open = openSubjects.has(subject);
            const title = document.createElement('summary');
            title.textContent = subject;
            group.appendChild(title);
            subjectGroups.set(subject, group);
        }
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'subject-menu__option';
        button.dataset.concept = value;
        button.textContent = label;
        group.appendChild(button);
    };
    addOption('SQL', 'subject:SQL', 'All concepts');
    state.quiz?.sections.forEach(sec => {
        const subject = sec.subject || 'SQL';
        const qCount = sec.items?.filter(it => it.question).length ?? 0;
        addOption(subject, sec.id, qCount > 0 ? `${sec.title} (${qCount} Qs)` : sec.title);
    });
    addOption('SQL', '__load_json__', 'Load JSON…');
    subjectGroups.forEach(group => conceptSelect.appendChild(group));
    updateConceptTooltip();
}

function updateConceptTooltip() {
    const selected = Array.from(conceptSelect.querySelectorAll<HTMLButtonElement>('[data-concept]'))
        .find(button => button.dataset.concept === state.activeConcept);
    const subject = selected?.closest('details')?.querySelector('summary')?.textContent;
    const label = selected ? `${subject || 'SQL'} · ${selected.textContent}` : 'Select a test';
    conceptLabel.querySelector<HTMLElement>('.quiz-header__select-text')!.textContent = label;
    conceptLabel.title = label;
    conceptSelect.querySelectorAll<HTMLButtonElement>('[data-concept]').forEach(button => {
        button.classList.toggle('subject-menu__option--active', button === selected);
        if (button === selected) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
    });
}

// Render Quiz HTML from JSON
function renderQuiz() {
    element('difficulty-filter-home').appendChild(difficultyFilter);
    quizContent.innerHTML = '';
    const questionNumbers = new Map<string, number>();

    state.quiz?.sections.forEach(sec => {
        const secEl = document.createElement('section');
        let writtenNumber = 0;
        secEl.id = sec.id;
        secEl.className = 'quiz-section';
        secEl.dataset.sectionId = sec.id;
        secEl.dataset.subject = sec.subject || 'SQL';

        // Section Header
        let qCount = 0;
        if (sec.items) {
            sec.items.forEach(it => { if (it.question) qCount++; });
        }

        const headEl = document.createElement('div');
        headEl.className = 'quiz-section__header';
        headEl.innerHTML = `
            <h2 class="quiz-section__title">${sec.title}</h2>
            <span class="quiz-section__count">${qCount > 0 ? `${qCount} Questions` : 'Practical'}</span>
        `;
        secEl.appendChild(headEl);
        const sectionReview = document.createElement('div');
        sectionReview.className = 'quiz-section__references';
        // Keep one concise section-level review link; question feedback
        // carries the more specific secondary references.
        sectionReview.innerHTML = referenceLinks(sec.references?.slice(0, 1), 'Review this topic');
        secEl.appendChild(sectionReview);

        // Section Scenario if at top of section
        if (sec.scenario && !sec.items?.some(it => it.type === 'scenario')) {
            const scEl = document.createElement('aside');
            scEl.className = 'quiz-section__scenario';
            scEl.innerHTML = `<strong>${sec.scenario.title}:</strong> ${formatCodeTokens(sec.scenario.content)}`;
            secEl.appendChild(scEl);
        }

        // Render Items (Questions or inline Scenarios)
        if (sec.items && Array.isArray(sec.items)) {
            sec.items.forEach(item => {
                if (item.type === 'scenario') {
                    const scEl = document.createElement('aside');
                    scEl.className = 'quiz-section__scenario';
                    scEl.id = item.id || '';
                    scEl.innerHTML = `<strong>${item.title}:</strong> ${formatCodeTokens(item.content)}`;
                    secEl.appendChild(scEl);
                } else if ('marks' in item) {
                    const written = renderWrittenQuestion(item, ++writtenNumber);
                    written.dataset.difficulty = item.difficulty || 'unclassified';
                    secEl.appendChild(written);
                } else if (item.question) {
                    const subject = sec.subject || 'SQL';
                    const questionNumber = (questionNumbers.get(subject) ?? 0) + 1;
                    questionNumbers.set(subject, questionNumber);
                    const fsEl = renderQuestionCard(item, sec.id, questionNumber, state.userAnswers[item.id]);
                    fsEl.dataset.difficulty = item.difficulty || 'unclassified';
                    secEl.appendChild(fsEl);
                }
            });
        }

        // Practical exercise (like Section E)
        if (sec.type === 'practical-exercise') {
            const erdEl = renderPracticalExercise(sec);
            secEl.appendChild(erdEl);
        }

        quizContent.appendChild(secEl);
    });

    // Apply concept filter visibility
    applyConceptFilter();
}

// Filter sections based on selected Concept
function applyConceptFilter() {
    testPrompt.hidden = state.activeConcept !== '';
    const selectedSection = state.quiz?.sections.find(section => section.id === state.activeConcept);
    const writtenOnly = selectedSection?.items?.some(item => 'marks' in item)
        && !selectedSection.items.some(item => 'options' in item);
    btnJumpNext.toggleAttribute('disabled', state.activeConcept === '' || Boolean(writtenOnly));
    btnRestart.toggleAttribute('disabled', state.activeConcept === '');
    const secBlocks = document.querySelectorAll<HTMLElement>('.quiz-section');
    secBlocks.forEach(sec => {
        const activeSubject = state.activeConcept.startsWith('subject:') ? state.activeConcept.slice('subject:'.length) : '';
        if (!isLocked(sec.dataset.sectionId || '') && (state.activeConcept === 'all' || (activeSubject && sec.dataset.subject === activeSubject) || sec.dataset.sectionId === state.activeConcept)) {
            sec.hidden = false;
        } else {
            sec.hidden = true;
        }
    });
    const filterHeader = quizContent.querySelector<HTMLElement>('.quiz-section:not([hidden]) .quiz-section__header');
    const filterHost = filterHeader || element('difficulty-filter-home');
    if (difficultyFilter.parentElement !== filterHost) filterHost.appendChild(difficultyFilter);
    difficultyFilter.hidden = state.activeConcept === '' || !filterHeader;
    const questions = quizContent.querySelectorAll<HTMLElement>('.quiz-section:not([hidden]) .question, .quiz-section:not([hidden]) .written-question');
    questions.forEach(question => {
        question.hidden = difficultySelect.value !== 'all' && question.dataset.difficulty !== difficultySelect.value;
    });
    quizContent.querySelectorAll<HTMLElement>('.quiz-section:not([hidden])').forEach(section => {
        const count = section.querySelector<HTMLElement>('.quiz-section__count');
        const sectionQuestions = section.querySelectorAll<HTMLElement>('.question, .written-question');
        if (count && sectionQuestions.length) {
            const shown = Array.from(sectionQuestions).filter(question => !question.hidden).length;
            count.textContent = difficultySelect.value === 'all' ? `${shown} Questions` : `${shown} of ${sectionQuestions.length} Questions`;
        }
    });
    if (questions.length && !Array.from(questions).some(question => !question.hidden)) btnJumpNext.setAttribute('disabled', '');
    difficultyEmpty.hidden = state.activeConcept === '' || Array.from(questions).some(question => !question.hidden) || questions.length === 0;
    resultsCard.hidden = true;
    updateHUD();
}

difficultySelect.addEventListener('change', applyConceptFilter);

// Select a quiz or open the JSON file picker.
conceptSelect.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-concept]') : null;
    if (!button) return;
    if (button.dataset.concept === '__load_json__') {
        subjectMenu.open = false;
        jsonFileInput.click();
        return;
    }
    state.activeConcept = button.dataset.concept!;
    subjectMenu.open = false;
    resultsCard.hidden = true;
    updateConceptTooltip();
    applyConceptFilter();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.addEventListener('click', event => {
    if (event.target instanceof Node && !subjectMenu.contains(event.target)) subjectMenu.open = false;
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && subjectMenu.open) {
        subjectMenu.open = false;
        conceptLabel.focus();
    }
});

// Question answer selection
quizContent.addEventListener('change', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement) || t.type !== 'radio') return;

    const qId = t.name;
    const fieldset = t.closest('fieldset');
    if (!fieldset || fieldset.classList.contains('question--answered')) return;

    const keyInfo = state.keyMap[qId];
    if (!keyInfo) return;

    const chosen = t.value;
    const correctVal = keyInfo.answer;
    const isCorrect = (chosen === correctVal);

    // Get correct option text
    const correctLabel = fieldset.querySelector(`.question-option[data-key="${correctVal}"]`);
    const correctText = correctLabel?.querySelector('.question-option__text')?.textContent?.trim() ?? '';

    // Save to state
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

    // Style Fieldset
    fieldset.classList.add('question--answered', isCorrect ? 'question--correct' : 'question--wrong');

    // Style Options
    fieldset.querySelectorAll<HTMLElement>('.question-option').forEach(row => {
        const k = row.dataset.key;
        const mark = row.querySelector('.question-option__mark');
        if (!mark) return;

        if (k === chosen) {
            if (isCorrect) {
                row.classList.add('question-option--correct');
                mark.textContent = '✓';
            } else {
                row.classList.add('question-option--wrong');
                mark.textContent = '✕';
            }
        } else if (k === correctVal && !isCorrect) {
            row.classList.add('question-option--answer');
            mark.textContent = '✓ (Correct)';
        } else {
            row.classList.add('question-option--dimmed');
        }
    });

    // Disable all inputs in this question
    fieldset.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach(r => r.disabled = true);

    // Display Feedback
    const feedbackEl = fieldset.querySelector('.feedback');
    if (feedbackEl) {
        feedbackEl.className = `feedback ${isCorrect ? 'feedback--correct' : 'feedback--incorrect'}`;
        feedbackEl.innerHTML = renderFeedbackContent(isCorrect, correctVal, correctText, keyInfo.explanation, keyInfo.explanationImage, keyInfo.explanationImageAlt, keyInfo.references, keyInfo.referenceLabel);
    }

    updateHUD();
});

quizContent.addEventListener('click', (e) => {
    const summary = e.target instanceof Element ? e.target.closest<HTMLElement>('.feedback__summary') : null;
    if (!summary) return;
    const feedback = summary.closest('.feedback');
    if (!feedback) return;
    const expanded = feedback.classList.toggle('feedback--expanded');
    summary.setAttribute('aria-expanded', String(expanded));
});

quizContent.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const summary = e.target instanceof Element ? e.target.closest<HTMLElement>('.feedback__summary') : null;
    if (!summary) return;
    e.preventDefault();
    summary.click();
});

quizContent.addEventListener('error', (event) => {
    if (event.target instanceof Element && event.target.matches('.feedback__image')) {
        event.target.closest('.feedback__figure')?.remove();
    }
}, true);

// Update Sticky HUD stats for active concept
function updateHUD() {
    const activeQuestions = Array.from(quizContent.querySelectorAll<HTMLElement>('.quiz-section:not([hidden]) .question:not([hidden])')).map(question => question.id);

    const total = activeQuestions.length;
    let answered = 0;
    let correct = 0;

    activeQuestions.forEach(id => {
        if (state.userAnswers[id]) {
            answered++;
            if (state.userAnswers[id].isCorrect) correct++;
        }
    });

    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    const accPct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

    const writtenOnly = total === 0 && quizContent.querySelector('.quiz-section:not([hidden]) .written-question:not([hidden])');
    hudAnswered.textContent = writtenOnly ? 'Self-assessed' : `${answered} / ${total}`;
    hudCorrect.hidden = Boolean(writtenOnly);
    hudAccuracy.hidden = Boolean(writtenOnly);
    hudCorrect.textContent = `${correct} correct`;
    hudAccuracy.textContent = `${accPct}%`;
    hudProgressFill.style.width = `${pct}%`;
    scoreLegacy.textContent = `${correct} correct · ${answered} of ${total} answered`;

    if (total > 0 && answered >= total) {
        renderResultsCard(total, correct, pct);
    }
}

// Jump to next unanswered question in active concept
function jumpToNext() {
    const selector = '.quiz-section:not([hidden]) .question:not([hidden]):not(.question--answered)';

    const next = document.querySelector(selector);
    if (next) {
        next.scrollIntoView({ behavior: 'smooth', block: 'center' });
        next.classList.add('question--highlighted');
        setTimeout(() => next.classList.remove('question--highlighted'), 1000);
    } else {
        resultsCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

btnJumpNext.addEventListener('click', jumpToNext);

// Render Results Summary Card
function renderResultsCard(total: number, correct: number, pct: number) {
    resultsCard.hidden = false;

    let sectionStatsHtml = '';
    state.quiz?.sections.forEach(sec => {
        if (sec.type === 'practical-exercise' || document.getElementById(sec.id)?.hidden) return;

        let secTotal = 0;
        let secCorrect = 0;

        sec.items?.forEach(it => {
            if ('options' in it && it.question && !document.getElementById(it.id)?.hidden) {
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
        <p class="results__subtitle">${pct >= 85 ? 'Outstanding mastery of these concepts!' : pct >= 70 ? 'Great job! Review any missed questions below.' : 'Good effort! Review the explanations above to strengthen tricky concepts.'}</p>
        <div class="results__grid">
            ${sectionStatsHtml}
        </div>
        <div class="results__actions">
            <button type="button" class="button button--ghost" id="btn-review-wrong">Review Incorrect Answers</button>
            <button type="button" class="button button--primary" id="btn-results-reset">Restart Quiz</button>
        </div>
    `;

    element('btn-review-wrong')?.addEventListener('click', () => {
        const firstWrong = document.querySelector('.quiz-section:not([hidden]) .question.question--wrong:not([hidden])');
        if (firstWrong) {
            firstWrong.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstWrong.classList.add('question--highlighted');
            setTimeout(() => firstWrong.classList.remove('question--highlighted'), 1000);
        } else {
            alert('All questions answered correctly!');
        }
    });

    element('btn-results-reset')?.addEventListener('click', () => {
        resetModal.hidden = false;
    });
}

// Restart Modal Handlers
btnRestart.addEventListener('click', () => {
    resetModal.hidden = false;
});

btnCancelReset.addEventListener('click', () => resetModal.hidden = true);
resetModal.addEventListener('click', (e) => {
    if (e.target === resetModal) resetModal.hidden = true;
});

btnConfirmReset.addEventListener('click', () => {
    resetModal.hidden = true;
    doReset();
});

function doReset() {
    state.userAnswers = {};
    renderQuiz();
    updateHUD();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Quiz has been reset.');
}

// File Input: Load any custom JSON file from computer
jsonFileInput.addEventListener('change', () => {
    const file = jsonFileInput.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        try {
            const parsed = JSON.parse(String(reader.result));
            state.activeConcept = 'all';
            loadQuizData(parsed, true);
            showToast(`Loaded "${parsed.title || file.name}" successfully!`);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err) {
            alert('Failed to parse JSON file: ' + (err instanceof Error ? err.message : String(err)));
        }
    };
    reader.readAsText(file);
    jsonFileInput.value = '';
});

// Scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
        btnScrollTop.classList.add('scroll-top--visible');
    } else {
        btnScrollTop.classList.remove('scroll-top--visible');
    }
});

btnScrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Prefer the separate JSON files when served over HTTP(S). Browsers block
// fetches from file://, so direct local opening uses the bundled fallback.
export async function initQuiz(role: 'regular' | 'master') {
    accessRole = role;
    if (role === 'regular' && Date.now() < shellRelease) {
        // Refresh the section menu at the release time without discarding answers.
        setTimeout(() => { populateConceptDropdown(); applyConceptFilter(); }, shellRelease - Date.now());
    }
    if (role !== 'master' && Date.now() < syncRelease) {
        // Reveal this topic for the regular PIN at its scheduled release time.
        setTimeout(() => { populateConceptDropdown(); applyConceptFilter(); }, syncRelease - Date.now());
    }
    try {
        loadQuizData(await loadQuizFromManifest());
    } catch (err) {
        console.warn('Could not load the quiz manifest; using bundled fallback:', err);
        if (window.DEFAULT_QUIZ_DATA) {
            loadQuizData(window.DEFAULT_QUIZ_DATA);
        } else {
            document.title = 'Revision Quiz';
        }
    }
}
