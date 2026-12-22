import type { HubChapter } from '../data/hub';

export interface PracticeSignals {
  recentMistakes: string[];
  userMasteryTags: string[];
}

/** Read the chapter quiz progress saved in this browser to find weak and strong topics. */
export function chapterPracticeSignals(chapter: HubChapter | undefined): PracticeSignals {
  if (!chapter) return { recentMistakes: [], userMasteryTags: [] };
  try {
    const raw = localStorage.getItem(`aetheria_quiz_progress_v1_${chapter.id}`);
    if (!raw) return { recentMistakes: [], userMasteryTags: [] };
    const saved = JSON.parse(raw) as { answers?: Record<string, { status?: string }> };
    const answers = saved?.answers ?? {};
    const topicById = new Map<string, string>();
    chapter.quiz.mcqs.forEach((q) => topicById.set(q.id, q.topic));
    chapter.quiz.drills.forEach((d) => topicById.set(d.id, d.topic));
    const ok = new Set<string>();
    const bad = new Set<string>();
    Object.entries(answers).forEach(([id, a]) => {
      const topic = topicById.get(id);
      if (!topic) return;
      if (a?.status === 'correct') ok.add(topic);
      else bad.add(topic);
    });
    return {
      recentMistakes: [...bad].slice(0, 4),
      userMasteryTags: [...ok].filter((t) => !bad.has(t)).slice(0, 6),
    };
  } catch {
    return { recentMistakes: [], userMasteryTags: [] };
  }
}
