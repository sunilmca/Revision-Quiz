import type { Quiz, Section } from "./types";

async function fetchJson<T>(path: string): Promise<T> {
    const response = await fetch(path);
    if (!response.ok) {
        throw new Error(`Could not load ${path}: ${response.status}`);
    }
    return response.json();
}

export async function loadQuizFromManifest(): Promise<Quiz> {
    const manifest = await fetchJson<{ title?: string; sections: { file: string; subject?: string }[] }>('quiz-manifest.json');
    if (!Array.isArray(manifest.sections)) {
        throw new Error('Invalid quiz manifest: missing sections array.');
    }

    const sections = await Promise.all(manifest.sections.map(async ({ file, subject = 'SQL' }) => {
        if (!file) throw new Error('Invalid quiz manifest: section file is missing.');
        return { ...await fetchJson<Section>(file), subject };
    }));

    return { ...manifest, sections };
}
