import type { CSSProperties } from 'react';
import { APP_NAME } from './constants';

/** Joins truthy class names: cn('a', cond && 'b') -> "a b". */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Converts a number to a px string; leaves strings untouched. */
export function px(value: number | string | undefined): string | undefined {
  return typeof value === 'number' ? `${value}px` : value;
}

/**
 * Builds a style object of CSS custom properties, skipping undefined values,
 * so components can expose design variations without one-off classes.
 */
export function cssVars(vars: Record<`--${string}`, string | number | undefined>): CSSProperties {
  const style: Record<string, string | number> = {};
  for (const [key, value] of Object.entries(vars)) {
    if (value !== undefined) style[key] = value;
  }
  return style as CSSProperties;
}

/** "About Us" -> "Marvel 100 Logistics Park — About Us". */
export function formatPageTitle(title?: string): string {
  return title ? `${APP_NAME} — ${title}` : APP_NAME;
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Reads JSON from localStorage without throwing (private mode, quota, bad data). */
export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    if (value === null || value === undefined) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: keep state in memory only */
  }
}
