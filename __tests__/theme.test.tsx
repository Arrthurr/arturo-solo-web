import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThemeToggle from '@/components/ThemeToggle';
import { THEME_STORAGE_KEY } from '@/lib/theme-script';

function mockMatchMedia(prefersDark: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  let matches = prefersDark;

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      get matches() {
        return matches;
      },
      media: query,
      addEventListener: (
        _event: string,
        listener: (event: MediaQueryListEvent) => void,
      ) => {
        listeners.add(listener);
      },
      removeEventListener: (
        _event: string,
        listener: (event: MediaQueryListEvent) => void,
      ) => {
        listeners.delete(listener);
      },
    })),
  });

  return {
    setPrefersDark(next: boolean) {
      matches = next;
      act(() => {
        listeners.forEach((listener) =>
          listener({ matches: next } as MediaQueryListEvent),
        );
      });
    },
  };
}

describe('ThemeToggle', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.theme;
    delete document.documentElement.dataset.themePreference;
    document.documentElement.style.colorScheme = '';
    const store = new Map<string, string>();
    Object.defineProperty(window, 'localStorage', {
      writable: true,
      configurable: true,
      value: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
        clear: () => {
          store.clear();
        },
      },
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('defaults to System and lets visitors choose Dark, Light, or System', async () => {
    const media = mockMatchMedia(true);
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const trigger = screen.getByRole('button', { name: 'Color theme: System' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByRole('menuitemradio', { name: 'System' }),
    ).toHaveAttribute('aria-checked', 'true');

    await user.click(screen.getByRole('menuitemradio', { name: 'Light' }));
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.dataset.themePreference).toBe('light');
    expect(document.documentElement.style.colorScheme).toBe('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    expect(trigger).toHaveAttribute('aria-label', 'Color theme: Light');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    // OS changes should not override an explicit Light choice.
    media.setPrefersDark(false);
    media.setPrefersDark(true);
    expect(document.documentElement.dataset.theme).toBe('light');

    // Switching back to System clears storage and follows OS dark preference.
    await user.click(trigger);
    await user.click(screen.getByRole('menuitemradio', { name: 'System' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.dataset.themePreference).toBe('system');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(trigger).toHaveAttribute('aria-label', 'Color theme: System');

    // Live OS changes now update the active theme automatically.
    media.setPrefersDark(false);
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('honors saved dark preference on load and closes on Escape', async () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    mockMatchMedia(false);
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const trigger = screen.getByRole('button', { name: 'Color theme: Dark' });
    await user.click(trigger);
    expect(screen.getByRole('menuitemradio', { name: 'Dark' })).toHaveAttribute(
      'aria-checked',
      'true',
    );

    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveFocus();
  });
});
