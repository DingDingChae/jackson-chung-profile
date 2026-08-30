import { describe, expect, it } from 'vitest';
import { applyVocabulary, formatBuildProvenance, matchesSearch, validateVocabulary } from '../src/App';

describe('runtime contracts', () => {
  it('uses the regular expression engine when regex mode is selected', () => {
    expect(matchesSearch('IT Support Specialist', '^IT\\s+Support', 'regex')).toBe(true);
    expect(matchesSearch('Customer service', '^IT\\s+Support$', 'regex')).toBe(false);
    expect(matchesSearch('Customer service', 'SERVICE', 'text')).toBe(true);
  });

  it('validates the bounded versioned vocabulary shape', () => {
    const result = validateVocabulary({ version: 1, replacements: { Profile: 'Portfolio' } }, 42);
    expect(result).toEqual({ valid: true, vocabulary: { Profile: 'Portfolio' } });
    expect(applyVocabulary('Profile and Profile', result.valid ? result.vocabulary : {})).toBe('Portfolio and Portfolio');
    expect(validateVocabulary({ version: 2, replacements: {} }).valid).toBe(false);
    expect(validateVocabulary({ version: 1, replacements: { constructor: 'unsafe' } }).valid).toBe(false);
    expect(validateVocabulary({ version: 1, replacements: {}, extra: true }).valid).toBe(false);
    expect(validateVocabulary({ version: 1, replacements: {} }, 256 * 1024 + 1).valid).toBe(false);
  });

  it('prints seconds and a timezone from build provenance, or an honest unavailable state', () => {
    const formatted = formatBuildProvenance('2026-08-29T20:00:00-04:00');
    expect(formatted).toMatch(/20|8/);
    expect(formatted).toMatch(/:00/);
    expect(formatted).toMatch(/[A-Z]{2,5}/);
    expect(formatBuildProvenance('not-a-date')).toBe('Build provenance unavailable');
  });
});
