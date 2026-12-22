import React, { useMemo } from 'react';
import { BarChart3, X } from 'lucide-react';
import { SUBJECTS } from '../data/syllabus';

const STORAGE_KEY = 'aetheria_xii_mastered_v1';

interface Props {
  open: boolean;
  onClose: () => void;
  mastered: Set<string>;
}

export const MasteryDashboard: React.FC<Props> = ({ open, onClose, mastered }) => {
  const stats = useMemo(() => {
    return SUBJECTS.map((s) => {
      const done = s.units.filter((u) => mastered.has(u.id)).length;
      const pct = s.units.length ? Math.round((done / s.units.length) * 100) : 0;
      const marks = s.units.reduce((a, u) => a + u.marks, 0);
      const doneMarks = s.units.filter((u) => mastered.has(u.id)).reduce((a, u) => a + u.marks, 0);
      return { s, done, total: s.units.length, pct, marks, doneMarks };
    });
  }, [mastered]);

  const totalDone = stats.reduce((a, x) => a + x.done, 0);
  const totalUnits = stats.reduce((a, x) => a + x.total, 0);
  const overall = totalUnits ? Math.round((totalDone / totalUnits) * 100) : 0;

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-label="Mastery dashboard"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(2,6,23,0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(720px, 100%)',
          background: 'rgba(8,12,22,0.98)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 16,
          padding: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={18} /> Mastery Dashboard
          </h2>
          <button type="button" onClick={onClose} aria-label="Close dashboard">
            <X size={16} />
          </button>
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, color: '#94a3b8' }}>Overall mastery</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{overall}%</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>
            {totalDone}/{totalUnits} units mastered
          </div>
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          {stats.map(({ s, done, total, pct, marks, doneMarks }) => (
            <div key={s.id} style={{ padding: 12, borderRadius: 12, background: 'rgba(255,255,255,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <strong>{s.name}</strong>
                <span style={{ color: '#94a3b8', fontSize: 12 }}>
                  {done}/{total} units · {pct}%
                </span>
              </div>
              <div style={{ height: 8, background: 'rgba(255,255,255,0.08)', borderRadius: 999, overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${pct}%`,
                    background: s.accent,
                    borderRadius: 999,
                    transition: 'width .3s',
                  }}
                />
              </div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
                Marks coverage: {doneMarks}/{marks}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};