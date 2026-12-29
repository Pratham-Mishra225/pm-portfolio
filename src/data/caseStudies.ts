import { BUILD_PROJECTS, type BuildProject } from './buildsContent';

export interface CaseStudyMedia {
  src: string;
  alt: string;
  caption?: string;
}

export interface BuildCaseStudy {
  slug: string;
  subtitle: string;
  image?: CaseStudyMedia;
  diagram?: CaseStudyMedia;
  problem: readonly string[];
  approach: readonly string[];
  implementation: readonly string[];
  learnings: readonly string[];
}

export interface ResolvedCaseStudy {
  project: BuildProject;
  content: BuildCaseStudy | null;
}

/**
 * Authored case-study entries keyed to stable slugs from `BUILD_PROJECTS`.
 * Stage 7 intentionally populates one sample entry (`customer-churn-prediction`);
 * remaining entries will be populated in Stage 8 from verified sources.
 */
const CASE_STUDIES_BY_SLUG: Readonly<Record<string, BuildCaseStudy>> = {
  'customer-churn-prediction': {
    slug: 'customer-churn-prediction',
    subtitle:
      'End-to-end classification pipeline predicting telecom customer churn across 7,043 records.',
    problem: [
      'Predicting telecom customer churn from 7,043 customer records to support retention targeting.',
    ],
    approach: [
      'Structured the workflow around a leakage-safe stratified train-test split, then compared Logistic Regression, Decision Tree, Random Forest, and SVC using stratified 5-fold cross-validation and hyperparameter tuning.',
    ],
    implementation: [
      'Built an end-to-end machine learning pipeline in Python using Pandas, Scikit-learn, Matplotlib, and Seaborn. Preprocessing included imputation, feature scaling, and one-hot encoding inside a stratified train-test setup on the 7,043 telecom customer records.',
    ],
    learnings: [
      'Selected Logistic Regression over the other evaluated models based on average precision, ROC-AUC, and interpretability.',
      'Reached 0.842 ROC-AUC and 72.19% recall on the held-out test set. Precision-recall trade-offs were analyzed to support threshold-based targeting for customer retention.',
    ],
  },
};

export function getCaseStudyBySlug(slug: string | undefined): ResolvedCaseStudy | null {
  const normalized = slug?.trim() ?? '';
  if (!normalized) {
    return null;
  }

  const project = BUILD_PROJECTS.find((item) => item.slug === normalized);
  if (!project) {
    return null;
  }

  return {
    project,
    content: CASE_STUDIES_BY_SLUG[project.slug] ?? null,
  };
}
