/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../src/App';

beforeEach(() => { localStorage.clear(); window.scrollTo = () => undefined; });
afterEach(() => cleanup());

describe('profile rendering contracts', () => {
  it('renders tab semantics and moves with arrow keys', () => {
    render(<App />);
    const profileTab = screen.getByRole('tab', { name: /profile/i });
    profileTab.focus();
    fireEvent.keyDown(profileTab, { key: 'ArrowDown' });
    expect(screen.getByRole('tab', { name: /experience/i }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').getAttribute('aria-labelledby')).toBe('tab-experience');
  });

  it('forces English and removes personal wording controls in focused profile mode', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('tab', { name: /settings/i })[0]);
    expect(screen.getByRole('heading', { name: /make this space yours/i })).toBeTruthy();
    fireEvent.click(screen.getByRole('checkbox', { name: /turn on focused profile mode/i }));
    expect(screen.queryByRole('heading', { name: /funny level, english/i })).toBeNull();
    expect(screen.queryByRole('heading', { name: /personal wording file/i })).toBeNull();
    expect((screen.getByRole('combobox', { name: /language mode/i }) as HTMLSelectElement).value).toBe('english');
  });

  it('opens and closes the regex dialog with focus returning to the trigger', () => {
    render(<App />);
    const builderButton = screen.getAllByRole('button', { name: /open regular expression builder/i })[0];
    fireEvent.click(builderButton);
    expect(screen.getByRole('dialog', { name: /regular expression workbench/i })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /close builder/i }));
    expect(document.activeElement).toBe(builderButton);
  });
});
