export interface TrajectoryEntry {
  index: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  highlights: readonly string[];
}

/**
 * Work experience entries sourced verbatim from root `data.json` (`experience`).
 * Education, projects, and certifications are intentionally excluded here.
 */
export const TRAJECTORY_ENTRIES: readonly TrajectoryEntry[] = [
  {
    index: '01',
    role: 'Project-Based Intern — Data Science',
    organization: 'Ascent Labs',
    location: 'Remote',
    duration: 'Nov 2026 – Dec 2026',
    highlights: [
      'Completed six practical projects covering exploratory data analysis, supervised machine learning, natural language processing and Generative AI.',
      'Developed and evaluated classification and regression models using Python, Pandas and Scikit-learn.'
    ],
  },
  {
    index: '02',
    role: 'Management Executive',
    organization: 'Axios EDIC, TCET Mumbai',
    location: 'Mumbai, India',
    duration: 'Jan 2025 – Jun 2025',
    highlights: [
      'Organized entrepreneurship workshops, startup networking events and innovation challenges, coordinating with founders, speakers and student participants.',
      'Led outreach and partnership efforts and contributed to promotional campaigns to grow event participation.',
    ],
  },
  {
    index: '03',
    role: 'Cybersecurity Research Intern (Academic Internship)',
    organization: 'CyberPeace Foundation',
    location: 'Remote',
    duration: 'Jan 2025 – Feb 2025',
    highlights: [
      'Researched cybersecurity tools, personal cyber safety, cybercrime awareness and AI-generated deepfakes.',
      'Prepared and presented research-based PowerPoint presentations on these topics.',
    ],
  },
] as const;
