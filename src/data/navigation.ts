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
