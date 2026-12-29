export interface CredentialRecord {
  title: string;
  issuer: string;
  issuedAt: string;
  dateLabel: string;
  status: string;
  category?: string;
  verifyUrl?: string;
}

export interface CredentialEntry extends CredentialRecord {
  index: string;
}

const RAW_CREDENTIALS: readonly CredentialRecord[] = [
  {
    title: 'McKinsey.org Forward Program',
    issuer: 'McKinsey & Company',
    issuedAt: '2025-12',
    dateLabel: 'December 2025',
    status: 'Completed',
    verifyUrl:
      'https://www.credly.com/badges/c61ea0ed-fee8-4d1b-9294-e694fcb482c1/linked_in_profile',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI | Standford Online',
    issuedAt: '2026-12',
    dateLabel: 'December 2026',
    status: 'Completed',
    verifyUrl:
      'https://www.coursera.org/account/accomplishments/specialization/BG1F7YS7RJKW',
  },
  {
    title: 'Aspire Leaders Program',
    issuer: 'Aspire Institute',
    issuedAt: '2026-09',
    dateLabel: 'September 2026',
    status: 'Completed',
  },
];

export const CREDENTIAL_ENTRIES: readonly CredentialEntry[] = [...RAW_CREDENTIALS]
  .sort((a, b) => b.issuedAt.localeCompare(a.issuedAt))
  .map((entry, idx) => ({
    ...entry,
    index: String(idx + 1).padStart(2, '0'),
  }));
