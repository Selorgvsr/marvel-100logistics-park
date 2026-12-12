import type { ReactNode } from 'react';

/* ------------------------------------------------------------------ */
/* Environment                                                         */
/* ------------------------------------------------------------------ */

declare global {
  interface ImportMetaEnv {
    readonly VITE_APP_NAME?: string;
    readonly VITE_API_BASE_URL?: string;
    readonly VITE_USE_MOCK_API?: string;
  }
}

/* ------------------------------------------------------------------ */
/* Auth & users                                                        */
/* ------------------------------------------------------------------ */

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}

export interface AuthSession {
  token: string | null;
  user: User | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface RegisterFormValues extends RegisterPayload {
  confirmPassword: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

/* ------------------------------------------------------------------ */
/* Site content                                                        */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  to: string;
}

/** One entry of the dark "numbered steps" tab sections (Build, Land, Buy…). */
export interface StepTabItem {
  label: string;
  title: string;
  text: string;
  /** Optional second, lighter paragraph (Buy / Sell pages). */
  more?: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Small lavender tile with an icon image and a short label. */
export interface IconTileItem {
  icon: string;
  label: ReactNode;
  /** Icon height in px (the design uses 50–58). */
  iconHeight?: number;
}

/** Large lavender card with an icon, title and description. */
export interface FeatureCardItem {
  icon: string;
  title: ReactNode;
  text: string;
}

/** Development-stage card with a progress bar and a call to action. */
export interface StageItem {
  range: string;
  percent: number;
  title: string;
  text: string;
  cta: string;
}

/** Alternating image + text row (Buy investors, revenue streams). */
export interface SplitFeatureItem {
  tag?: string;
  title: string;
  paragraphs: string[];
  closing?: string;
  image: string;
  alt: string;
}
