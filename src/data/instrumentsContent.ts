export interface InstrumentEntry {
  name: string;
  projects?: readonly string[];
}

export interface InstrumentCategory {
  index: string;
  name: string;
  entries: readonly InstrumentEntry[];
}

export interface InstrumentProjectLink {
  title: string;
  year: number;
  matchedInstruments: readonly string[];
}

/**
 * Exact categories and entries sourced from root `data.json` (`skills`).
 * Project associations reflect only exact matches with `projects[].tech`.
 */
export const INSTRUMENT_CATEGORIES: readonly InstrumentCategory[] = [
  {
    index: '01',
    name: 'Programming & Querying',
    entries: [
      {
        name: 'Python',
        projects: [
          'Customer Churn Prediction',
          'Google Play Store Data Analysis',
          'Social Media Crisis Agent',
          'AI Decision Intelligence System (AIDIS)',
        ],
      },
      {
        name: 'SQL',
        projects: ['Sales Analytics Dashboard'],
      },
      {
        name: 'Java(DSA)',
      },
    ],
  },
  {
    index: '02',
    name: 'Data Analysis',
    entries: [
      {
        name: 'Pandas',
        projects: [
          'Customer Churn Prediction',
          'Google Play Store Data Analysis',
        ],
      },
      {
        name: 'NumPy',
        projects: ['Google Play Store Data Analysis'],
      },
      {
        name: 'Exploratory Data Analysis (EDA)',
      },
      {
        name: 'Statistical Analysis',
      },
    ],
  },
  {
    index: '03',
    name: 'Machine Learning',
    entries: [
      {
        name: 'Scikit-learn',
        projects: ['Customer Churn Prediction'],
      },
      {
        name: 'PyTorch',
      },
    ],
  },
  {
    index: '04',
    name: 'Data Visualization & BI',
    entries: [
      {
        name: 'Power BI',
        projects: ['Sales Analytics Dashboard'],
      },
      {
        name: 'Tableau',
      },
      {
        name: 'Matplotlib',
        projects: [
          'Customer Churn Prediction',
          'Google Play Store Data Analysis',
        ],
      },
      {
        name: 'Seaborn',
        projects: [
          'Customer Churn Prediction',
          'Google Play Store Data Analysis',
        ],
      },
      {
        name: 'Excel',
        projects: ['Sales Analytics Dashboard'],
      },
    ],
  },
] as const;

export const INSTRUMENT_PROJECT_LINKS: readonly InstrumentProjectLink[] = [
  {
    title: 'Customer Churn Prediction',
    year: 2026,
    matchedInstruments: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    title: 'Google Play Store Data Analysis',
    year: 2026,
    matchedInstruments: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    title: 'Sales Analytics Dashboard',
    year: 2026,
    matchedInstruments: ['SQL', 'Power BI', 'Excel'],
  },
  {
    title: 'Social Media Crisis Agent',
    year: 2026,
    matchedInstruments: ['Python'],
  },
  {
    title: 'AI Decision Intelligence System (AIDIS)',
    year: 2025,
    matchedInstruments: ['Python'],
  },
] as const;

export const INSTRUMENT_TOTAL_COUNT = INSTRUMENT_CATEGORIES.reduce(
  (sum, category) => sum + category.entries.length,
  0,
);
