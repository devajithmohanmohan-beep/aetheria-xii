import { useEffect, useState } from 'react';
import type { SubjectId } from '../data/syllabus';
import type { HubTab } from '../data/hub/types';

export type PapersSubject = SubjectId | 'english';

export type HubRoute =
  | { name: 'home' }
  | { name: 'hub'; subject: SubjectId }
  | { name: 'practice'; subject: SubjectId }
  | { name: 'papers'; subject: PapersSubject }
  | { name: 'chapter'; chapterId: string; tab: HubTab };

const SUBJECT_IDS: SubjectId[] = ['chemistry', 'physics', 'biology', 'mathematics'];
const TABS: HubTab[] = ['notes', 'lab', 'quiz', 'video'];

/**
 * Hash routing keeps every link static-host friendly (Cloudflare Pages, no server rewrite needed).
 *   #/                      → home
 *   #/hub/chemistry         → subject chapter hub
 *   #/chapter/chm-2/notes   → chapter page tab (notes | lab | quiz | video)
 */
export function parseHash(hash: string): HubRoute {
  const clean = hash.replace(/^#/, '').replace(/^\/+/, '').replace(/\/+$/, '');
  if (!clean) return { name: 'home' };
  const parts = clean.split('/').map((p) => decodeURIComponent(p));
  if (parts[0] === 'hub' && parts[1] && SUBJECT_IDS.includes(parts[1] as SubjectId)) {
    return { name: 'hub', subject: parts[1] as SubjectId };
  }
  if (parts[0] === 'practice' && parts[1] && SUBJECT_IDS.includes(parts[1] as SubjectId)) {
    return { name: 'practice', subject: parts[1] as SubjectId };
  }
  const PAPER_SUBJECTS: string[] = [...SUBJECT_IDS, 'english'];
  if (parts[0] === 'papers') {
    const sub = parts[1] && PAPER_SUBJECTS.includes(parts[1]) ? (parts[1] as PapersSubject) : 'chemistry';
    return { name: 'papers', subject: sub };
  }
  if (parts[0] === 'chapter' && parts[1]) {
    // Sanitise the chapter id so crafted URLs cannot inject unexpected values.
    if (!/^[a-z0-9-]+$/i.test(parts[1])) return { name: 'home' };
    const tab = parts[2] && TABS.includes(parts[2] as HubTab) ? (parts[2] as HubTab) : 'notes';
    return { name: 'chapter', chapterId: parts[1], tab };
  }
  return { name: 'home' };
}

export const useHashRoute = (): HubRoute => {
  const [route, setRoute] = useState<HubRoute>(() =>
    typeof window === 'undefined' ? { name: 'home' } : parseHash(window.location.hash)
  );

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
};

export const navigateHash = (path: string): void => {
  const next = path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`;
  if (window.location.hash !== next) window.location.hash = next;
};

export const goHome = (): void => navigateHash('#/');
export const openHub = (subject: SubjectId): void => navigateHash(`#/hub/${subject}`);
export const openChapter = (chapterId: string, tab: HubTab = 'notes'): void =>
  navigateHash(`#/chapter/${chapterId}/${tab}`);
export const openPractice = (subject: SubjectId): void => navigateHash(`#/practice/${subject}`);
export const openPapers = (subject: PapersSubject): void => navigateHash(`#/papers/${subject}`);
