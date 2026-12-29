'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import {
  setThemePreference,
  useThemePreference,
  type ThemePreference,
} from '@/lib/theme';

const options: {
  value: ThemePreference;
  label: string;
  Icon: typeof Sun;
}[] = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
];

const preferenceLabels: Record<ThemePreference, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
};

export default function ThemeToggle() {
  const preference = useThemePreference();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activePreference: ThemePreference = preference ?? 'system';
  const label =
    preference === null
      ? 'Color theme'
      : `Color theme: ${preferenceLabels[preference]}`;

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function openAndFocus(index?: number) {
    setOpen(true);
    const targetIndex =
      index ??
      Math.max(
        0,
        options.findIndex((option) => option.value === activePreference),
      );
    requestAnimationFrame(() => {
      itemRefs.current[targetIndex]?.focus();
    });
  }

  function selectOption(value: ThemePreference) {
    setThemePreference(value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const currentIndex = itemRefs.current.findIndex(
      (item) => item === document.activeElement,
    );
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (currentIndex + 1) % options.length;
      itemRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (currentIndex - 1 + options.length) % options.length;
      itemRefs.current[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      itemRefs.current[options.length - 1]?.focus();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  }

  return (
    <div className="theme-picker" ref={containerRef}>
      <button
        ref={buttonRef}
        type="button"
        className="theme-toggle"
        onClick={() => (open ? setOpen(false) : setOpen(true))}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            openAndFocus();
          } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            openAndFocus(options.length - 1);
          }
        }}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="theme-menu"
        title={label}
      >
        <Sun className="theme-icon-light" size={18} aria-hidden="true" />
        <Moon className="theme-icon-dark" size={18} aria-hidden="true" />
        <Monitor className="theme-icon-system" size={18} aria-hidden="true" />
      </button>

      {open && (
        <div
          id="theme-menu"
          role="menu"
          aria-label="Color theme"
          className="theme-menu"
          onKeyDown={onMenuKeyDown}
        >
          {options.map(({ value, label: optionLabel, Icon }, index) => {
            const checked = activePreference === value;
            return (
              <button
                key={value}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={checked}
                className={checked ? 'theme-option active' : 'theme-option'}
                onClick={() => selectOption(value)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{optionLabel}</span>
                {checked && (
                  <Check
                    className="theme-option-check"
                    size={15}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
