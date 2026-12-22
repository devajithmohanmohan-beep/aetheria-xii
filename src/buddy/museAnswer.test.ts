import { describe, it, expect } from 'vitest';
import { answerDoubt, PART_NAMES } from './museAnswer';
import type { DoubtSource } from './museAnswer';

const sampleSource: DoubtSource = {
  title: 'Ohm\'s Law',
  notes: [{ heading: 'Ohm\'s Law', points: ['Voltage equals current times resistance: V = I R.'] }],
  callouts: [{ title: 'Formula', lines: ['V = I R'] }],
  glossary: [{ term: 'Resistance', meaning: 'Opposition to current flow.' }],
  examTraps: ['Do not confuse EMF with terminal voltage.'],
  viva: [{ q: 'State Ohm\'s law', a: 'V = I R.' }],
  formulas: [{ label: 'Ohm', expr: 'V = I R' }],
  points: ['Recap point'],
};

describe('answerDoubt', () => {
  it('returns a matched answer for a known term', () => {
    const r = answerDoubt(sampleSource, 'what is resistance');
    expect(r.matched).toBe(true);
    expect(r.answer.length).toBeGreaterThan(0);
  });

  it('handles simpler chip', () => {
    const r = answerDoubt(sampleSource, 'Explain simpler');
    expect(r.answer).toContain('In one line');
  });

  it('handles hint chip', () => {
    const r = answerDoubt(sampleSource, 'resistance hint');
    expect(r.answer).toContain('Micro-hint');
  });

  it('handles empty question', () => {
    const r = answerDoubt(sampleSource, '');
    expect(r.matched).toBe(false);
  });

  it('PART_NAMES has 5 entries', () => {
    expect(PART_NAMES.length).toBe(5);
  });
});