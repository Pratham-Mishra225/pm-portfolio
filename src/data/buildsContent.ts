export interface BuildProject {
  index: string;
  slug: string;
  title: string;
  year: number | null;
  tech: readonly string[];
  github: string | null;
  liveDemo: string | null;
  highlights: readonly string[];
}

function toSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const RAW_PROJECTS: ReadonlyArray<Omit<BuildProject, 'index' | 'slug'>> = [
  {
    title: 'Customer Churn Prediction',
    year: 2026,
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/Pratham-Mishra225/Consumer-Churn-Prediction',
    liveDemo: null,
    highlights: [
      'Built an end-to-end machine learning pipeline on 7,043 telecom customer records to predict churn, using imputation, feature scaling, one-hot encoding and a leakage-safe stratified train-test split.',
      'Compared Logistic Regression, Decision Tree, Random Forest and SVC with stratified 5-fold cross-validation and hyperparameter tuning; selected Logistic Regression for average precision, ROC-AUC and interpretability.',
      'Achieved 0.842 ROC-AUC and 72.19% recall on the held-out test set; analyzed precision-recall trade-offs to support threshold-based targeting for customer retention.',
    ],
  },
  {
    title: 'QuizCraft',
    year: 2026,
    tech: ['React', 'TypeScript', 'Express.js', 'MongoDB', 'Gemini AI'],
    github: 'https://github.com/Pratham-Mishra225/QuizCraft',
    liveDemo: 'https://quizcraft-xtol.onrender.com/',
    highlights: [
      'Developed a full-stack AI-powered quiz platform using React, Express.js and MongoDB, enabling secure quiz creation, automated scoring and personalized attempt tracking.',
      'Engineered 10+ REST APIs with JWT authentication, rate limiting, Zod validation and OpenAPI-driven type-safe client generation using Orval and React Query.',
      'Integrated Gemini AI to generate quizzes from custom topics and PDF documents, implementing secure file uploads, validation and configurable request throttling.',
    ],
  },
  {
    title: 'Google Play Store Data Analysis',
    year: 2026,
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/Pratham-Mishra225/Google_AppStore_DC-EDA',
    liveDemo: null,
    highlights: [
      'Analyzed 10,841 app records through profiling, cleaning and exploratory analysis of ratings, installs, pricing, categories and monetization patterns.',
      'Resolved duplicates and inconsistent data types to produce 10,358 unique records for analysis and visualization.',
      'Found that about 92.6% of apps are free and that installs and review counts are very strongly related (Spearman ρ = 0.971), turning the findings into app-market insights.',
    ],
  },
  {
    title: 'Social Media Crisis Agent',
    year: 2026,
    tech: ['Python', 'CrewAI', 'FastAPI', 'React'],
    github: 'https://github.com/Pratham-Mishra225/Social_Media_Crisis_Agent',
    liveDemo: null,
    highlights: [
      'Engineered an AI-driven crisis intelligence platform that transforms large volumes of social media activity into actionable business insights.',
      'Developed multi-agent decision workflows for sentiment analysis, risk assessment, incident prioritization, and response strategy generation.',
      'Automated the identification of reputational risks by analyzing social conversations and surfacing emerging crisis signals in real time.',
    ],
  },
  {
    title: 'BlogSpace',
    year: 2026,
    tech: [
      'React',
      'TypeScript',
      'Express.js',
      'MongoDB',
      'TanStack Router',
      'Tailwind CSS',
    ],
    github: 'https://github.com/Pratham-Mishra225/BlogSpace',
    liveDemo: 'https://blog-space225.vercel.app',
    highlights: [
      'Full-stack publishing platform for long-form writing, with a React frontend and an Express REST API backed by MongoDB.',
      'Rich text editor with drafts, publishing and owner-only edit and delete.',
      'JWT authentication, writer profiles, follows and likes, with Zod request validation.',
    ],
  },
  {
    title: 'Sales Analytics Dashboard',
    year: 2026,
    tech: ['SQL', 'Power BI', 'Excel'],
    github: null,
    liveDemo: null,
    highlights: [
      'Analyzed sales and customer datasets to identify revenue trends, regional performance, and product profitability.',
      'Built interactive dashboards tracking KPIs, conversion metrics, and business growth indicators.',
      'Generated actionable insights supporting data-driven business decisions.',
    ],
  },
  {
    title: 'PromptVault',
    year: 2026,
    tech: ['React', 'Node.js', 'MongoDB', 'Product Analytics'],
    github: null,
    liveDemo: null,
    highlights: [
      'Engineered a knowledge management platform for storing, organizing, and retrieving AI prompts through structured categorization and search.',
      'Designed metadata-driven retrieval workflows to improve prompt discoverability and reduce information fragmentation.',
      'Implemented user authentication, prompt tagging, and collection management features to enhance productivity and content organization.',
    ],
  },
  {
    title: 'AI Decision Intelligence System (AIDIS)',
    year: 2025,
    tech: ['Python', 'React', 'AI Agents'],
    github: null,
    liveDemo: null,
    highlights: [
      'Built a decision-support platform capable of generating strategic business recommendations using AI-powered multi-agent workflows.',
      'Implemented trade-off analysis frameworks to evaluate business alternatives and improve decision quality.',
      'Designed scalable frontend and backend architecture supporting dynamic business intelligence workflows.',
    ],
  },
  {
    title: 'InsightRAG',
    year: null,
    tech: [],
    github: 'https://github.com/Pratham-Mishra225/InsightRAG',
    liveDemo: null,
    highlights: [],
  },
  {
    title: 'CreditGuard',
    year: null,
    tech: [],
    github: 'https://github.com/Pratham-Mishra225/CreditGuard',
    liveDemo: null,
    highlights: [],
  },
];

export const BUILD_PROJECTS: readonly BuildProject[] = RAW_PROJECTS.map(
  (project, idx) => ({
    ...project,
    index: String(idx + 1).padStart(2, '0'),
    slug: toSlug(project.title),
  }),
);
