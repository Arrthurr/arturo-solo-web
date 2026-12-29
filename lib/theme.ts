'use client';

import { useSyncExternalStore } from 'react';
import { THEME_STORAGE_KEY } from './theme-script';

export type Theme = 'light' | 'dark';
export type ThemePreference = Theme | 'system';
export { THEME_STORAGE_KEY };

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function getStoredPreference(): ThemePreference {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'dark' || value === 'light' ? value : 'system';
  } catch {
    return 'system';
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

export function applyThemePreference(preference: ThemePreference) {
  if (typeof document === 'undefined') return;
  const resolved: Theme =
    preference === 'system' ? getSystemTheme() : preference;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themePreference = preference;
  document.documentElement.style.colorScheme = resolved;
}

export function getThemePreference(): ThemePreference {
  if (typeof document === 'undefined') return 'system';
  const attr = document.documentElement.dataset.themePreference;
  if (attr === 'dark' || attr === 'light' || attr === 'system') return attr;
  return getStoredPreference();
}

export function getResolvedTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') return attr;
  const pref = getStoredPreference();
  return pref === 'system' ? getSystemTheme() : pref;
}

export function setThemePreference(preference: ThemePreference) {
  applyThemePreference(preference);
  try {
    if (preference === 'system') {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference);
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
  emit();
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

  const onMediaChange = () => {
    if (getThemePreference() === 'system') {
      applyThemePreference('system');
      emit();
    }
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
    const next: ThemePreference =
      event.newValue === 'dark' || event.newValue === 'light'
        ? event.newValue
        : 'system';
    applyThemePreference(next);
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

function getServerSnapshot(): ThemePreference | null {
  return null;
}

export function useThemePreference(): ThemePreference | null {
  return useSyncExternalStore(subscribe, getThemePreference, getServerSnapshot);
}
