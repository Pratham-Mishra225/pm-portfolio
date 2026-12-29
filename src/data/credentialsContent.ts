export interface CredentialEntry {
  index: string;
  title: string;
  issuer: string;
  year: number;
  status: string;
  category?: string;
  verifyUrl?: string;
}

/**
 * Completed courses and certifications sourced verbatim from root `data.json`.
 * `category` and `verifyUrl` are omitted where not supplied in `data.json`.
 */
export const CREDENTIAL_ENTRIES: readonly CredentialEntry[] = [
  {
    index: '01',
    title: 'McKinsey Forward Program',
    issuer: 'McKinsey & Company',
    year: 2025,
    status: 'Completed',
  },
  {
    index: '02',
    title: 'Aspire leaders Program',
    issuer: 'Aspire institute',
    year: 2026,
    status: 'Completed',
  },
  {
    index: '03',
    title: 'Machine Learning Specialization',
    issuer: 'Andrew Ng, DeepLearning.AI',
    year: 2026,
    status: 'Completed',
  },
] as const;
