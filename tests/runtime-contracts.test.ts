import { describe, expect, it } from 'vitest';
import { applyVocabulary, BUILD_UPDATED_AT, BUILD_VERSION, CONVERTER_MAX_BYTES, convertJsonToMarkdown, detectFileType, formatBuildProvenance, inspectConverterFile, matchesSearch, validateVocabulary } from '../src/App';
import fs from 'node:fs';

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
    expect(formatBuildProvenance('')).toBe('Build provenance unavailable');
  });

  it('does not carry a stale hard-coded provenance fallback', () => {
    const source = fs.readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
    expect(source).not.toContain("|| '2026-08-29T20:00:00-04:00'");
    expect(BUILD_VERSION).not.toBe('1.0.0');
    expect(BUILD_UPDATED_AT).not.toBe('2026-08-29T20:00:00-04:00');
  });

  it('detects file types from bytes, not misleading extensions', () => {
    expect(detectFileType(new TextEncoder().encode('{"name":"Jackson"}'))).toBe('json');
    expect(detectFileType(new TextEncoder().encode('{"name":'))).toBe('text');
    expect(detectFileType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe('png');
    expect(detectFileType(new TextEncoder().encode('%PDF-1.7'))).toBe('pdf');
  });

  it('bounds inspection and validates JSON-to-Markdown conversion output', async () => {
    const json = new File(['{"name":"Jackson"}'], 'profile.png', { type: 'image/png' });
    const inspected = await inspectConverterFile(json);
    expect(inspected.type).toBe('json');
    expect(inspected.canConvert).toBe(true);
    expect(inspected.preview).toContain('Jackson');
    const converted = convertJsonToMarkdown(new TextEncoder().encode('{"name":"Jackson"}'));
    expect(converted.ok).toBe(true);
    if (converted.ok) expect(converted.text).toContain('```json');
    expect(convertJsonToMarkdown(new TextEncoder().encode('{"name":')).ok).toBe(false);
    expect(convertJsonToMarkdown(new Uint8Array(CONVERTER_MAX_BYTES + 1)).ok).toBe(false);
  });
});
