'use client';

import { Moon, Sun } from 'lucide-react';
import { toggleTheme, useTheme } from '@/lib/theme';

export default function ThemeToggle() {
  const theme = useTheme();
  const isDark = theme === 'dark';
  const label =
    theme === null
      ? 'Toggle color theme'
      : isDark
        ? 'Switch to light mode'
        : 'Switch to dark mode';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => toggleTheme()}
      aria-label={label}
      aria-pressed={theme === null ? undefined : isDark}
      title={label}
    >
      <Sun className="theme-icon-sun" size={18} aria-hidden="true" />
      <Moon className="theme-icon-moon" size={18} aria-hidden="true" />
    </button>
  );
}
