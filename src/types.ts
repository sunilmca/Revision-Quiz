export interface Reference {
    file: string;
    label: string;
    page?: number;
}

export type Context =
    | { type: 'table'; title: string; columns: string[]; rows: (string | number | null)[][] }
    | { type: 'text'; title: string; content: string };

interface Explanation {
    explanation: string;
    explanationImage: string;
    explanationImageAlt: string;
    references: Reference[];
    referenceLabel: string;
}

export interface Question extends Partial<Explanation> {
    id: string;
    type?: 'question';
    question: string;
    answer: string;
    options: { key: string; text: string }[];
    context?: Context;
}

interface Scenario {
    type: 'scenario';
    id?: string;
    title: string;
    content: string;
    question?: never;
}

export interface WrittenQuestion {
    id: string;
    type?: 'written';
    question: string;
    marks: number;
    answer: string;
    context?: Context;
    references?: Reference[];
    referenceLabel?: string;
}

export interface Section {
    id: string;
    title: string;
    subject?: string;
    type?: string;
    items?: (Question | Scenario | WrittenQuestion)[];
    scenario?: Pick<Scenario, 'title' | 'content'>;
    references?: Reference[];
    brief?: string[];
    solution?: {
        title?: string;
        diagram?: string;
        legend?: string;
        entities?: string[];
        activeLoanLimits?: string;
        references?: string;
    };
}

export interface Quiz {
    title?: string;
    sections: Section[];
}

export interface AnswerKey extends Explanation {
    answer: string;
    sectionId: string;
}

export interface Answer extends Explanation {
    chosen: string;
    isCorrect: boolean;
    correctVal: string;
    correctText: string;
}

declare global {
    interface Window {
        DEFAULT_QUIZ_DATA?: Quiz;
    }
}
