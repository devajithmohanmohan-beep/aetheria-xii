import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CHAPTERS, getChapter } from '../data/hub';
import { AI_LESSONS } from '../data/library';
import { SUBJECTS, getSubjectById } from '../data/syllabus';

interface Result {
  id: string;
  title: string;
  subtitle: string;
  kind: string;
  action: () => void;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onOpenChapter: (id: string) => void;
  onOpenLesson: (id: string) => void;
  onOpenSubject: (id: string) => void;
}

export const ContentSearch: React.FC<Props> = ({ open, onClose, onOpenChapter, onOpenLesson, onOpenSubject }) => {
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQ('');
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo<Result[]>(() => {
    const needle = q.trim().toLowerCase();
    if (needle.length < 2) return [];
    const out: Result[] = [];
    // chapters
    for (const c of CHAPTERS) {
      const hay = `${c.title} ${c.tagline} ${c.branch}`.toLowerCase();
      if (hay.includes(needle)) {
        out.push({
          id: `ch-${c.id}`,
          title: c.title,
          subtitle: `${c.subject} · ${c.branch}`,
          kind: 'Chapter',
          action: () => {
            onOpenChapter(c.id);
            onClose();
          },
        });
      }
    }
    // lessons
    for (const l of AI_LESSONS) {
      const hay = `${l.title} ${l.subtitle}`.toLowerCase();
      if (hay.includes(needle)) {
        out.push({
          id: `ls-${l.id}`,
          title: l.title,
          subtitle: `AI video · ${l.subject}`,
          kind: 'Lesson',
          action: () => {
            onOpenLesson(l.id);
            onClose();
          },
        });
      }
    }
    // subjects
    for (const s of SUBJECTS) {
      if (s.name.toLowerCase().includes(needle) || s.tagline.toLowerCase().includes(needle)) {
        out.push({
          id: `sj-${s.id}`,
          title: s.name,
          subtitle: s.tagline,
          kind: 'Subject',
          action: () => {
            onOpenSubject(s.id);
            onClose();
          },
        });
      }
    }
    return out.slice(0, 40);
  }, [q, onOpenChapter, onOpenLesson, onOpenSubject, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-label="Content search"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(2,6,23,0.7)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '60px 16px',
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(640px, 100%)',
          background: 'rgba(8,12,22,0.98)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 16,
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Search size={16} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search chapters, lessons, subjects…"
            aria-label="Search content"
            style={{ flex: 1, background: 'transparent', border: 'none', color: '#f8fafc', outline: 'none', fontSize: 14 }}
          />
          <button type="button" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>
        <div style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {results.length === 0 ? (
            <p style={{ padding: 16, color: '#94a3b8', fontSize: 13 }}>
              {q.trim().length < 2 ? 'Type at least 2 characters.' : 'No matches.'}
            </p>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={r.action}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 14px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  color: '#f8fafc',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600 }}>{r.title}</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>
                  {r.kind} · {r.subtitle}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};