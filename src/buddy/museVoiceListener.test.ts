import { describe, it, expect } from 'vitest';
import { matchWakePhrase } from './museVoiceListener';

describe('matchWakePhrase', () => {
  it('matches "I have a doubt"', () => {
    const r = matchWakePhrase('I have a doubt about resistance');
    expect(r.matched).toBe(true);
    expect(r.question).toContain('resistance');
  });
  it('does not match casual text', () => {
    const r = matchWakePhrase('the weather is nice today');
    expect(r.matched).toBe(false);
  });
  it('matches "Muse, doubt"', () => {
    const r = matchWakePhrase('Muse, doubt');
    expect(r.matched).toBe(true);
  });
});