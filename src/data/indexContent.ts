export interface FocusArea {
  index: string;
  title: string;
  items: readonly string[];
}

export interface IndexMetaItem {
  label: string;
  value: string;
  detail: string;
}

export interface SectionPointer {
  index: string;
  title: string;
  description: string;
  to: string;
}

export interface ExternalProfileLink {
  label: string;
  href: string;
}

/**
 * Subset of verified fields sourced from root `data.json`.
 * Keep in sync with `data.json` without inventing values.
 */
export const INDEX_IDENTITY = {
  name: 'Pratham Mishra',
  location: 'Mumbai, India',
  institution: 'Thakur College of Engineering and Technology, University of Mumbai',
  degree: 'B.E. Computer Engineering',
  summary:
    'I am a Computer Engineering student at Thakur College of Engineering and Technology, University of Mumbai. My work sits across data analytics, machine learning, and business problem-solving, and I am currently seeking Data Science and ML internships.',
} as const;

export const INDEX_METADATA: readonly IndexMetaItem[] = [
  {
    label: 'Program',
    value: 'B.E. Computer Engineering',
    detail: 'Expected graduation June 2028',
  },
  {
    label: 'Academic Standing',
    value: '9.23 / 10 CGPA',
    detail: 'University of Mumbai',
  },
  {
    label: 'Portfolio Record',
    value: '10 projects',
    detail: '2 roles · 3 certifications',
  },
  {
    label: 'Location',
    value: 'Mumbai, India',
    detail: 'Seeking Data Science & ML internships',
  },
] as const;

export const INDEX_FOCUS_AREAS: readonly FocusArea[] = [
  {
    index: '01',
    title: 'Programming & Querying',
    items: ['Python', 'SQL', 'Java(DSA)'],
  },
  {
    index: '02',
    title: 'Data Analysis',
    items: [
      'Pandas',
      'NumPy',
      'Exploratory Data Analysis (EDA)',
      'Statistical Analysis',
    ],
  },
  {
    index: '03',
    title: 'Machine Learning',
    items: ['Scikit-learn', 'PyTorch'],
  },
  {
    index: '04',
    title: 'Data Visualization & BI',
    items: ['Power BI', 'Tableau', 'Matplotlib', 'Seaborn', 'Excel'],
  },
] as const;

export const INDEX_EXTERNAL_LINKS: readonly ExternalProfileLink[] = [
  { label: 'GitHub', href: 'https://github.com/Pratham-Mishra225' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prathammishraa/' },
  { label: 'Codolio', href: 'https://codolio.com/profile/Pratham225' },
] as const;

export const INDEX_SECTION_POINTERS: readonly SectionPointer[] = [
  {
    index: '02',
    title: 'Instruments',
    description: 'Languages, libraries, and reporting tools listed in the portfolio.',
    to: '/instruments',
  },
  {
    index: '03',
    title: 'Builds',
    description: 'Archive of 10 documented projects with links and technical context.',
    to: '/builds',
  },
  {
    index: '04',
    title: 'Trajectory',
    description: 'Academic background and 2 recorded experience entries.',
    to: '/trajectory',
  },
  {
    index: '05',
    title: 'Credentials',
    description: 'Register of 3 certifications and their recorded status.',
    to: '/credentials',
  },
] as const;
