import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Container } from '../../components/ui/Container';
import { TextLink } from '../../components/ui/TextLink';
import { getCaseStudyBySlug } from '../../data/caseStudies';
import { PageShell } from '../PageShell';
import styles from './BuildCaseStudyPage.module.css';

interface ChapterConfig {
  index: string;
  title: string;
  paragraphs: readonly string[];
}

export function BuildCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const resolved = getCaseStudyBySlug(slug);

  if (!resolved) {
    return (
      <PageShell
        index="03"
        label="Builds"
        title="Case study not found"
        description="This case-study route does not match a project in the portfolio archive."
      >
        <TextLink to="/builds">Back to Builds</TextLink>
      </PageShell>
    );
  }

  const { project, content } = resolved;
  const chapters: readonly ChapterConfig[] | null = content
    ? [
        { index: '01', title: 'Problem', paragraphs: content.problem },
        { index: '02', title: 'Approach', paragraphs: content.approach },
        {
          index: '03',
          title: 'Implementation',
          paragraphs: content.implementation,
        },
        { index: '04', title: 'Learnings', paragraphs: content.learnings },
      ]
    : null;

  const hasMedia = Boolean(content?.image || content?.diagram);

  return (
    <>
      <article aria-labelledby="case-study-title">
        <header className={styles.header}>
          <Container>
            <div className={styles.backRow}>
              <Link to="/builds" className={styles.backLink}>
                <ArrowLeft
                  size={15}
                  aria-hidden="true"
                  className={styles.backArrow}
                />
                <span>Back to Builds</span>
              </Link>
              <span className={styles.projectNumber}>
                Build {project.index}
              </span>
            </div>

            <div className={styles.heroGrid}>
              <div className={styles.titleBlock}>
                <h1 id="case-study-title" className={styles.title}>
                  {project.title}
                </h1>
                {content?.subtitle ? (
                  <p className={styles.subtitle}>{content.subtitle}</p>
                ) : null}
              </div>

              <aside className={styles.metaAside} aria-label="Project metadata">
                {project.year !== null ? (
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Year</span>
                    <span className={styles.metaValue}>{project.year}</span>
                  </div>
                ) : null}

                {project.tech.length > 0 ? (
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Technologies</span>
                    <span className={styles.metaValue}>
                      {project.tech.join(' · ')}
                    </span>
                  </div>
                ) : null}

                {project.github || project.liveDemo ? (
                  <div className={styles.linksRow}>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.externalLink}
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
                        className={styles.externalLink}
                      >
                        <span>View deployment</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </aside>
            </div>
          </Container>
        </header>

        {hasMedia && content ? (
          <section className={styles.mediaSection} aria-label="Project media">
            <Container>
              {content.image ? (
                <figure className={styles.figure}>
                  <img
                    src={content.image.src}
                    alt={content.image.alt}
                    className={styles.mediaImage}
                  />
                  {content.image.caption ? (
                    <figcaption className={styles.figcaption}>
                      {content.image.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}

              {content.diagram ? (
                <figure className={styles.figure}>
                  <img
                    src={content.diagram.src}
                    alt={content.diagram.alt}
                    className={styles.mediaImage}
                  />
                  {content.diagram.caption ? (
                    <figcaption className={styles.figcaption}>
                      {content.diagram.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </Container>
          </section>
        ) : null}

        <section
          className={styles.chaptersSection}
          aria-label="Case study chapters"
        >
          <Container>
            {chapters ? (
              <div className={styles.chapterList}>
                {chapters.map((chapter) => (
                  <section
                    key={chapter.index}
                    className={styles.chapter}
                    aria-labelledby={`chapter-${chapter.index}`}
                  >
                    <header className={styles.chapterHeader}>
                      <span className={styles.chapterIndex}>
                        {chapter.index}
                      </span>
                      <h2
                        id={`chapter-${chapter.index}`}
                        className={styles.chapterTitle}
                      >
                        {chapter.title}
                      </h2>
                    </header>

                    <div className={styles.chapterBody}>
                      {chapter.paragraphs.map((paragraph) => (
                        <p key={paragraph} className={styles.paragraph}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className={styles.pendingBox}>
                <p className={styles.pendingText}>
                  The four-chapter case study for this project (Problem,
                  Approach, Implementation, Learnings) has not been populated
                  yet.
                </p>
              </div>
            )}
          </Container>
        </section>

        <div className={styles.returnSection}>
          <Container>
            <div className={styles.returnBar}>
              <Link to="/builds" className={styles.backLink}>
                <ArrowLeft
                  size={15}
                  aria-hidden="true"
                  className={styles.backArrow}
                />
                <span>Back to Builds</span>
              </Link>
            </div>
          </Container>
        </div>
      </article>
    </>
  );
}
