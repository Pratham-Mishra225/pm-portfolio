export interface NavItem {
  index: string;
  label: string;
  to: string;
  end?: boolean;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { index: '01', label: 'Index', to: '/', end: true },
  { index: '02', label: 'Instruments', to: '/instruments' },
  { index: '03', label: 'Builds', to: '/builds' },
  { index: '04', label: 'Trajectory', to: '/trajectory' },
  { index: '05', label: 'Credentials', to: '/credentials' },
] as const;

export interface PageNavItem {
  index: string;
  title: string;
  description: string;
  to: string;
}

export const PAGE_NAV_ITEMS = {
  index: {
    index: '01',
    title: 'Index',
    description: 'Back to homepage',
    to: '/',
  },
  instruments: {
    index: '02',
    title: 'Instruments',
    description:
      'Languages, libraries, and reporting tools listed in the portfolio.',
    to: '/instruments',
  },
  builds: {
    index: '03',
    title: 'Builds',
    description:
      'Archive of 10 documented projects with links and technical context.',
    to: '/builds',
  },
  trajectory: {
    index: '04',
    title: 'Trajectory',
    description: 'Academic background and recorded experience.',
    to: '/trajectory',
  },
  credentials: {
    index: '05',
    title: 'Credentials',
    description: 'Certifications and their recorded status.',
    to: '/credentials',
  },
} as const satisfies Record<string, PageNavItem>;
