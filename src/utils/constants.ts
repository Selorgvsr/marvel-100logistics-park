import type { NavItem } from '@/types';

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Marvel 100 Logistics Park';
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true';

/** Every route path in the app. Use these instead of string literals. */
export const ROUTES = {
  home: '/',
  about: '/about',
  land: '/land-asset',
  build: '/build-asset',
  rentLease: '/rent-lease-asset',
  projects: '/projects',
  sustainability: '/sustainability',
  contact: '/contact',
  buy: '/buy',
  sell: '/sell',
  revenueModel: '/business-revenue-model',
  solar: '/solar',
  terms: '/terms-and-conditions',
  privacy: '/privacy-policy',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
} as const;

export const CONTACT = {
  email: 'shekar@marvel100logisticspark.com',
  phoneDisplay: '+91 9444126240',
  phoneHref: 'tel:+919444126240',
} as const;

export const COPYRIGHT_TEXT = 'Copyright 2025 marvel100logosticspark.com';

/** The design's logo (120×80 PNG), served as-is from /public. */
export const LOGO_SRC = '/images/logo.png';
export const LOGO_ALT = 'Marvel 100 Logistics park';

/** Header navigation (the "Contact" button is rendered separately). */
export const HEADER_NAV: NavItem[] = [
  { label: 'Buy', to: ROUTES.buy },
  { label: 'Sell', to: ROUTES.sell },
  { label: 'Rent & Lease asset', to: ROUTES.rentLease },
  { label: 'Project', to: ROUTES.projects },
];

export const FOOTER_COMPANY_NAV: NavItem[] = [
  { label: 'About Us', to: ROUTES.about },
  { label: 'Sustainability', to: ROUTES.sustainability },
  { label: 'Project', to: ROUTES.projects },
  { label: 'Business revenue model', to: ROUTES.revenueModel },
  { label: 'Solar', to: ROUTES.solar },
  { label: 'Terms and Conditions', to: ROUTES.terms },
  { label: 'Privacy Policy', to: ROUTES.privacy },
];

export const FOOTER_SERVICES_NAV: NavItem[] = [
  { label: 'Land asset', to: ROUTES.land },
  { label: 'Build asset', to: ROUTES.build },
  { label: 'Rent & Lease asset', to: ROUTES.rentLease },
];

export const STORAGE_KEYS = {
  session: 'marvel100.session',
  mockUsers: 'marvel100.mockUsers',
} as const;

export const MIN_PASSWORD_LENGTH = 8;
