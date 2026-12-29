export interface InstrumentCategory {
  index: string;
  name: string;
  entries: readonly string[];
}

/**
 * Exact categories and entries sourced from root `data.json` (`skills`).
 */
export const INSTRUMENT_CATEGORIES: readonly InstrumentCategory[] = [
  {
    index: '01',
    name: 'Programming & Querying',
    entries: ['Python', 'SQL', 'Java (DSA)'],
  },
  {
    index: '02',
    name: 'Data Analysis',
    entries: [
      'Pandas',
      'NumPy',
      'Exploratory Data Analysis (EDA)',
      'Statistical Analysis',
    ],
  },
  {
    index: '03',
    name: 'Machine Learning',
    entries: ['Scikit-learn', 'PyTorch'],
  },
  {
    index: '04',
    name: 'Data Visualization & BI',
    entries: ['Power BI', 'Tableau', 'Matplotlib', 'Seaborn', 'Excel'],
  },
] as const;
