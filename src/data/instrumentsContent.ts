export interface InstrumentCategory {
  label: string;
  name: string;
  primary: string;
  secondary: readonly string[];
}

/**
 * Exact categories and technologies preserved from root `data.json` (`skills`).
 * Primary/secondary grouping is for typographic hierarchy only, not proficiency.
 */
export const INSTRUMENT_CATEGORIES: readonly InstrumentCategory[] = [
  {
    label: '01 / CODE',
    name: 'Programming & Querying',
    primary: 'Python',
    secondary: ['SQL', 'Java (DSA)'],
  },
  {
    label: '02 / ANALYSE',
    name: 'Data Analysis',
    primary: 'Pandas',
    secondary: [
      'NumPy',
      'Exploratory Data Analysis (EDA)',
      'Statistical Analysis',
    ],
  },
  {
    label: '03 / MODEL',
    name: 'Machine Learning',
    primary: 'Scikit-learn',
    secondary: ['PyTorch'],
  },
  {
    label: '04 / PRESENT',
    name: 'Data Visualization & BI',
    primary: 'Power BI',
    secondary: ['Tableau', 'Matplotlib', 'Seaborn', 'Excel'],
  },
] as const;
