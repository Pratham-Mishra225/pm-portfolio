import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { BuildProject } from '../../data/buildsContent';
import styles from './BuildPreviewPanel.module.css';

export interface BuildPreviewPanelProps {
  project: BuildProject;
  totalCount: number;
  headingAs?: 'h2' | 'h3';
}

export function BuildPreviewPanel({
  project,
  totalCount,
  headingAs: Heading = 'h2',
}: BuildPreviewPanelProps) {
  const [leadHighlight, ...remainingHighlights] = project.highlights;

  return (
    <div className={styles.panel}>
      <div className={styles.topMeta}>
        <span className={styles.counter}>
          {project.index} / {String(totalCount).padStart(2, '0')}
        </span>
        {project.year !== null ? (
          <span className={styles.year}>{project.year}</span>
        ) : null}
      </div>

      <Heading className={styles.title}>{project.title}</Heading>

      {leadHighlight ? (
        <p className={styles.summary}>{leadHighlight}</p>
      ) : (
        <p className={styles.emptyNote}>
          Project notes have not been added to the portfolio record yet.
        </p>
      )}

      {remainingHighlights.length > 0 ? (
        <ul className={styles.highlights}>
          {remainingHighlights.map((item) => (
            <li key={item} className={styles.highlightItem}>
              {item}
            </li>
          ))}
        </ul>
      ) : null}

      {project.tech.length > 0 ? (
        <div className={styles.techBlock}>
          <span className={styles.techLabel}>Technologies</span>
          <p className={styles.techList}>{project.tech.join(' · ')}</p>
        </div>
      ) : null}

      <div className={styles.actions}>
        <Link to={`/builds/${project.slug}`} className={styles.primaryAction}>
          <span>Open case study</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalAction}
          >
            <span>GitHub</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : null}

        {project.liveDemo ? (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalAction}
          >
            <span>View deployment</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </div>
  );
}
