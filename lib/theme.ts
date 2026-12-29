'use client';

import { useSyncExternalStore } from 'react';
import { THEME_STORAGE_KEY } from './theme-script';

export type Theme = 'light' | 'dark';
export { THEME_STORAGE_KEY };

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function getStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

function getSystemTheme(): Theme {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function applyTheme(theme: Theme) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function getResolvedTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') return attr;
  return getStoredTheme() ?? getSystemTheme();
}

export function setTheme(theme: Theme) {
  applyTheme(theme);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
  emit();
}

export function toggleTheme(): Theme {
  const next: Theme = getResolvedTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}

function subscribe(callback: () => void) {
  listeners.add(callback);

  if (typeof window === 'undefined') {
    return () => {
      listeners.delete(callback);
    };
  }

  const media =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;

  const onMediaChange = (event: MediaQueryListEvent) => {
    if (getStoredTheme() === null) {
      applyTheme(event.matches ? 'dark' : 'light');
      emit();
    }
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    const next =
      event.newValue === 'dark' || event.newValue === 'light'
        ? event.newValue
        : getSystemTheme();
    applyTheme(next);
    emit();
  };

  media?.addEventListener('change', onMediaChange);
  window.addEventListener('storage', onStorage);

  return () => {
    listeners.delete(callback);
    media?.removeEventListener('change', onMediaChange);
    window.removeEventListener('storage', onStorage);
  };
}

function getServerSnapshot(): Theme | null {
  return null;
}

export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribe, getResolvedTheme, getServerSnapshot);
}
