import type { Answer, AnswerVisual, Context, Question, Reference, Section, WrittenQuestion } from "./types";

export function renderWrittenQuestion(item: WrittenQuestion, number: number) {
    const card = document.createElement('fieldset');
    card.className = 'written-question';
    card.id = item.id;
    card.innerHTML = `
        <legend class="written-question__prompt">${number}. ${escapeHtml(item.question)}</legend>
        ${renderQuestionContext(item.context)}
        <label class="written-question__label">
            Your answer${item.marks == null ? '' : ` (${escapeHtml(item.marks)} ${item.marks === 1 ? 'mark' : 'marks'})`}
            <textarea class="written-question__answer" rows="4"></textarea>
        </label>
        <details class="written-question__guide">
            <summary>${item.marks == null ? 'Reveal model answer' : 'Reveal marking guide'}</summary>
            <p class="written-question__model">${escapeHtml(item.answer)}</p>
            ${renderExplanationImage(item.explanationImage, item.explanationImageAlt)}
            <div class="written-question__visuals"></div>
            <div class="question__references">${referenceLinks(item.references, item.referenceLabel)}</div>
        </details>
    `;
    if (item.answerVisuals?.length) {
        const guide = card.querySelector<HTMLDetailsElement>('.written-question__guide')!;
        // Defer both image requests and answer captions until the first reveal.
        guide.addEventListener('toggle', () => {
            const visuals = card.querySelector<HTMLElement>('.written-question__visuals')!;
            if (guide.open && !visuals.childElementCount) {
                visuals.innerHTML = renderAnswerVisuals(item.answerVisuals!);
            }
        });
    }
    return card;
}

function renderAnswerVisuals(visuals: AnswerVisual[]) {
    return visuals.map(visual => {
        const src = getSafeExplanationImageSrc(visual.src);
        if (!src) return '';
        const source = visual.file ? referenceLinks([{
            file: visual.file, page: visual.page,
            label: visual.page ? `Lecture PDF p. ${visual.page}` : 'Lecture PDF'
        }], 'Source') : '';
        return `<figure class="written-question__visual">
            <a href="${escapeHtml(src)}" target="_blank" rel="noopener" aria-label="${escapeHtml(`Enlarge: ${visual.alt}`)}">
                <img class="written-question__visual-image" src="${escapeHtml(src)}" alt="${escapeHtml(visual.alt)}" loading="lazy">
            </a>
            <figcaption><strong>${visual.kind === 'supplementary' ? 'Supplementary teaching diagram' : 'Lecture figure'}</strong>: ${escapeHtml(visual.caption)}<br>
                <a class="review-link" href="${escapeHtml(src)}" target="_blank" rel="noopener">Open full-size visual</a> ${source}
            </figcaption>
        </figure>`;
    }).join('');
}

export function referenceLinks(references: Reference[] | undefined, prefix = 'Review source') {
    return (references || []).map(reference => {
        if (!reference?.file || !reference?.label) return '';
        try {
            const url = new URL(reference.file, document.baseURI);
            if (!['http:', 'https:', 'file:'].includes(url.protocol)) return '';
            if (reference.page) url.hash = `page=${reference.page}`;
            return `<a class="review-link" href="${escapeHtml(url.href)}" target="_blank" rel="noopener">${escapeHtml(prefix)}: ${escapeHtml(reference.label)}</a>`;
        } catch {
            return '';
        }
    }).join(' ');
}

export function formatCodeTokens(text: string) {
    if (!text) return '';
    return text.replace(/([A-Z_]+(?:([A-Za-z0-9_,\s→=]+)))/g, '<code>$1</code>')
               .replace(/([A-Za-z0-9_]+\s*→\s*[A-Za-z0-9_]+)/g, '<code>$1</code>')
               .replace(/(se\.sportNO\s*=\s*sp\.sportNO)/g, '<code>$1</code>');
}

// Render Question Card
export function renderQuestionCard(q: Question, sectionId: string, displayQuestionNumber: number, existing?: Answer) {
    const fs = document.createElement('fieldset');
    fs.className = 'question';
    fs.id = q.id;
    fs.dataset.qid = q.id;
    fs.dataset.sectionId = sectionId;

    if (existing) {
        fs.classList.add('question--answered', existing.isCorrect ? 'question--correct' : 'question--wrong');
    }

    let optionsHtml = '';
    q.options.forEach(opt => {
        let rowClass = 'question-option';
        let markText = '';

        if (existing) {
            if (opt.key === existing.chosen) {
                if (existing.isCorrect) {
                    rowClass += ' question-option--correct';
                    markText = '✓';
                } else {
                    rowClass += ' question-option--wrong';
                    markText = '✕';
                }
            } else if (opt.key === existing.correctVal && !existing.isCorrect) {
                rowClass += ' question-option--answer';
                markText = '✓ (Correct)';
            } else {
                rowClass += ' question-option--dimmed';
            }
        }

        optionsHtml += `
            <label class="${rowClass}" data-key="${opt.key}">
                <input type="radio" name="${q.id}" value="${opt.key}" class="question-option__radio" ${existing ? 'disabled' : ''} ${existing && existing.chosen === opt.key ? 'checked' : ''}>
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
        <div class="feedback ${existing ? (existing.isCorrect ? 'feedback--correct' : 'feedback--incorrect') : ''}" aria-live="polite">
                    ${existing ? renderFeedbackContent(existing.isCorrect, existing.correctVal, existing.correctText, existing.explanation, existing.explanationImage, existing.explanationImageAlt, existing.references, existing.referenceLabel) : ''}
        </div>
    `;

    return fs;
}

function renderQuestionContext(context?: Context) {
    if (!context?.type || !context?.title) return '';

    if (context.type === 'table' && Array.isArray(context.columns) && Array.isArray(context.rows)) {
        const headings = context.columns.map(column => `<th scope="col">${escapeHtml(column)}</th>`).join('');
        const rows = context.rows.map(row => {
            const cells = row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('');
            return `<tr>${cells}</tr>`;
        }).join('');
        return `<aside class="question-context"><strong class="question-context__title">${escapeHtml(context.title)}</strong><table class="question-context__table"><thead><tr>${headings}</tr></thead><tbody>${rows}</tbody></table></aside>`;
    }

    if (context.type === 'text' && context.content) {
        return `<aside class="question-context"><strong class="question-context__title">${escapeHtml(context.title)}</strong>${escapeHtml(context.content)}</aside>`;
    }

    return '';
}

function escapeHtml(value: unknown) {
    return String(value).replace(/[&<>'"]/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    })[char] ?? char);
}

function getSafeExplanationImageSrc(source?: string) {
    if (typeof source !== 'string' || !source.trim()) return '';

    try {
        const url = new URL(source.trim(), document.baseURI);
        return ['http:', 'https:', 'file:'].includes(url.protocol) ? url.href : '';
    } catch {
        return '';
    }
}

function renderExplanationImage(source?: string, alt?: string) {
    const src = getSafeExplanationImageSrc(source);
    if (!src) return '';

    const imageAlt = alt || 'Explanation illustration';
    return `<div class="feedback__figure" tabindex="0" role="region" aria-label="Explanation diagram; scroll horizontally if needed"><img class="feedback__image" src="${escapeHtml(src)}" alt="${escapeHtml(imageAlt)}" loading="lazy"></div><a class="review-link" href="${escapeHtml(src)}" target="_blank" rel="noopener">Open full-size diagram</a>`;
}

export function renderFeedbackContent(isCorrect: boolean, correctVal: string, correctText: string, explanation: string, explanationImage: string, explanationImageAlt: string, references: Reference[], referenceLabel: string) {
    const summary = isCorrect
        ? `<strong>Correct.</strong>`
        : `<strong>Incorrect.</strong> Correct answer: <strong>${correctVal}. ${correctText}</strong>.`;
    const sourceLinks = referenceLinks(references, 'Related reading');
    const details = (explanation ? `<span class="feedback__explanation"><strong>Explanation:</strong> ${explanation}</span>` : '')
        + (sourceLinks ? `<div class="question__references">${sourceLinks}</div>` : '')
        + renderExplanationImage(explanationImage, explanationImageAlt);
    return `<span class="feedback__summary" role="button" tabindex="0" aria-expanded="false">${summary}</span><div class="feedback__details">${details}</div>`;
}

// Render Practical Exercise (Section E)
export function renderPracticalExercise(sec: Section) {
    const wrap = document.createElement('div');
    wrap.className = 'erd';

    let briefHtml = '';
    if (sec.brief && Array.isArray(sec.brief)) {
        briefHtml = sec.brief.map(p => `<p>${p}</p>`).join('');
    }

    let solHtml = '';
    if (sec.solution) {
        const sol = sec.solution;
        const entList = sol.entities ? sol.entities.map(e => `<li>${e}</li>`).join('') : '';

        solHtml = `
            <details class="erd__details">
                <summary>${sol.title || 'Reveal solution'}</summary>
                <div class="erd__content">
                    ${sol.diagram ? `<pre class="erd__diagram">${sol.diagram}</pre>` : ''}
                    ${sol.legend ? `<p><strong>Legend:</strong> ${sol.legend}</p>` : ''}
                    ${entList ? `<ul class="erd__entities">${entList}</ul>` : ''}
                    ${sol.activeLoanLimits ? `<p>${sol.activeLoanLimits}</p>` : ''}
                    ${sol.references ? `<p class="erd__references">${sol.references}</p>` : ''}
                </div>
            </details>
        `;
    }

    wrap.innerHTML = briefHtml + solHtml;
    return wrap;
}
