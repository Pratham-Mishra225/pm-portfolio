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
 * All statements are grounded strictly in root `data.json` without inventing
 * missing metrics, architecture, dates, technologies, or URLs.
 */
const CASE_STUDIES_BY_SLUG: Readonly<Record<string, BuildCaseStudy>> = {
  'customer-churn-prediction': {
    slug: 'customer-churn-prediction',
    subtitle:
      'End-to-end classification pipeline predicting telecom customer churn across 7,043 records.',
    problem: [
      'I worked on predicting telecom customer churn from 7,043 customer records to support retention targeting.',
    ],
    approach: [
      'I structured the workflow around a leakage-safe stratified train-test split, then compared Logistic Regression, Decision Tree, Random Forest, and SVC using stratified 5-fold cross-validation and hyperparameter tuning.',
    ],
    implementation: [
      'Built an end-to-end machine learning pipeline in Python using Pandas, Scikit-learn, Matplotlib, and Seaborn. Preprocessing included imputation, feature scaling, and one-hot encoding inside a stratified train-test setup on the 7,043 telecom customer records.',
    ],
    learnings: [
      'I selected Logistic Regression over the other evaluated models based on average precision, ROC-AUC, and interpretability.',
      'The model reached 0.842 ROC-AUC and 72.19% recall on the held-out test set. Analyzing precision-recall trade-offs helped frame threshold-based targeting for customer retention.',
    ],
  },
  quizcraft: {
    slug: 'quizcraft',
    subtitle:
      'Full-stack AI-powered quiz platform with automated scoring, attempt tracking, and PDF-based generation.',
    problem: [
      'I built QuizCraft to support creating quizzes from custom topics or PDF documents, scoring them automatically, and tracking individual attempts.',
    ],
    approach: [
      'I separated the application into a React and TypeScript frontend backed by an Express.js and MongoDB REST API, using OpenAPI-driven client generation with Orval and React Query to keep client calls aligned with the API schema.',
    ],
    implementation: [
      'Engineered 10+ REST APIs with JWT authentication, rate limiting, and Zod validation.',
      'Integrated Gemini AI to generate quizzes from custom topics and uploaded PDF files, adding file upload validation and configurable request throttling.',
    ],
    learnings: [
      'A deployment is recorded for this project via the live demo link. Detailed notes on edge cases, test coverage, and implementation trade-offs are not yet recorded in the portfolio data.',
    ],
  },
  'google-play-store-data-analysis': {
    slug: 'google-play-store-data-analysis',
    subtitle:
      'Exploratory data analysis of 10,841 Play Store app records cleaned to 10,358 unique entries.',
    problem: [
      'I analyzed 10,841 Google Play Store app records to examine ratings, installs, pricing, categories, and monetization patterns. The raw records contained duplicates and inconsistent data types that needed resolving before analysis.',
    ],
    approach: [
      'I followed a profiling, cleaning, and exploratory analysis sequence so summary statistics and charts were built only on the deduplicated dataset.',
    ],
    implementation: [
      'Used Python, Pandas, NumPy, Matplotlib, and Seaborn to resolve duplicates and inconsistent data types, producing 10,358 unique records for analysis and visualization.',
    ],
    learnings: [
      'About 92.6% of apps in the cleaned dataset are free, and installs show a very strong correlation with review counts (Spearman ρ = 0.971).',
      'Additional notes on dataset limitations and follow-up analysis are not yet documented in the portfolio data.',
    ],
  },
  'social-media-crisis-agent': {
    slug: 'social-media-crisis-agent',
    subtitle:
      'Multi-agent crisis intelligence platform for analyzing social media activity and surfacing risk signals.',
    problem: [
      'High volumes of social media activity make it difficult to spot emerging reputational risks early. I built this platform to turn social activity into structured signals and response options.',
    ],
    approach: [
      'I used multi-agent decision workflows to divide sentiment analysis, risk assessment, incident prioritization, and response strategy generation into distinct stages.',
    ],
    implementation: [
      'Implemented with Python, CrewAI, FastAPI, and React to automate identifying reputational risks and surfacing emerging crisis signals in real time.',
    ],
    learnings: [
      'Evaluation metrics, deployment status, and documented failure modes are not recorded in the portfolio data yet.',
    ],
  },
  blogspace: {
    slug: 'blogspace',
    subtitle:
      'Full-stack publishing platform for long-form writing with drafts, profiles, and owner-only controls.',
    problem: [
      'I wanted a publishing platform geared toward long-form writing with support for drafts, publishing, and basic reader-writer interactions.',
    ],
    approach: [
      'I paired a React and TypeScript frontend (using TanStack Router and Tailwind CSS) with an Express.js REST API backed by MongoDB.',
    ],
    implementation: [
      'Built a rich text editor supporting drafts, publishing, and owner-only edit and delete actions.',
      'Implemented JWT authentication, writer profiles, follows, likes, and Zod request validation.',
    ],
    learnings: [
      'A deployment is recorded for this project via the live demo link. Detailed notes on performance, testing, and trade-offs are not yet recorded in the portfolio data.',
    ],
  },
  'sales-analytics-dashboard': {
    slug: 'sales-analytics-dashboard',
    subtitle:
      'Interactive BI dashboard analyzing sales revenue trends, regional performance, and profitability.',
    problem: [
      'I examined sales and customer datasets to surface revenue trends, regional performance, and product profitability.',
    ],
    approach: [
      'I structured the work around tracking KPIs, conversion metrics, and business growth indicators inside interactive dashboards.',
    ],
    implementation: [
      'Used SQL, Power BI, and Excel to analyze the datasets and build interactive dashboards for business reporting.',
    ],
    learnings: [
      'No GitHub repository or live deployment URL is recorded in the portfolio data for this project.',
      'Specific dataset details, KPI definitions, and quantitative findings are not yet documented here.',
    ],
  },
  promptvault: {
    slug: 'promptvault',
    subtitle:
      'Knowledge management platform for storing, tagging, and retrieving AI prompts.',
    problem: [
      'I built PromptVault to reduce fragmentation when storing and finding AI prompts, using structured categorization and search instead of ad-hoc notes.',
    ],
    approach: [
      'I designed metadata-driven retrieval workflows around categorization, tagging, and collection management.',
    ],
    implementation: [
      'Implemented with React, Node.js, MongoDB, and Product Analytics, covering user authentication, prompt tagging, search, and collection management features.',
    ],
    learnings: [
      'No GitHub repository or live deployment URL is recorded in the portfolio data for this project.',
      'Detailed notes on search behavior, usage, and trade-offs are not yet documented here.',
    ],
  },
  'ai-decision-intelligence-system-aidis': {
    slug: 'ai-decision-intelligence-system-aidis',
    subtitle:
      'Decision-support platform using multi-agent workflows for trade-off analysis.',
    problem: [
      'I built a decision-support platform intended to help structure strategic business recommendations across competing alternatives.',
    ],
    approach: [
      'I paired multi-agent workflows with trade-off analysis frameworks to evaluate alternatives systematically.',
    ],
    implementation: [
      'Built with Python, React, and AI Agents, combining frontend and backend components to support dynamic business intelligence workflows.',
    ],
    learnings: [
      'No GitHub repository or live deployment URL is recorded in the portfolio data for this project.',
      'Evaluation details, architecture specifics, and known limitations are not yet documented here.',
    ],
  },
  insightrag: {
    slug: 'insightrag',
    subtitle:
      'Repository recorded in the portfolio archive; case-study documentation is pending.',
    problem: [
      'No problem statement is recorded in the portfolio data for InsightRAG yet.',
    ],
    approach: [
      'No design or architectural approach is documented in the portfolio data for InsightRAG yet.',
    ],
    implementation: [
      'No year, technology list, or implementation highlights are recorded in data.json. The linked GitHub repository is available from the metadata panel.',
    ],
    learnings: [
      'Learnings and limitations cannot be summarized until verified repository notes are added.',
    ],
  },
  creditguard: {
    slug: 'creditguard',
    subtitle:
      'Repository recorded in the portfolio archive; case-study documentation is pending.',
    problem: [
      'No problem statement is recorded in the portfolio data for CreditGuard yet.',
    ],
    approach: [
      'No design or architectural approach is documented in the portfolio data for CreditGuard yet.',
    ],
    implementation: [
      'No year, technology list, or implementation highlights are recorded in data.json. The linked GitHub repository is available from the metadata panel.',
    ],
    learnings: [
      'Learnings and limitations cannot be summarized until verified repository notes are added.',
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
