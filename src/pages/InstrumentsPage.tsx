import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { TextLink } from '../components/ui/TextLink';
import {
  INSTRUMENT_CATEGORIES,
  INSTRUMENT_PROJECT_LINKS,
  INSTRUMENT_TOTAL_COUNT,
} from '../data/instrumentsContent';
import styles from './InstrumentsPage.module.css';

export function InstrumentsPage() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="instruments-heading">
        <Container>
          <div className={styles.introTop}>
            <SectionLabel index="02">Instruments</SectionLabel>
            <p className={styles.introMeta}>
              {INSTRUMENT_CATEGORIES.length} categories · {INSTRUMENT_TOTAL_COUNT}{' '}
              entries
            </p>
          </div>

          <div className={styles.introGrid}>
            <h1 id="instruments-heading" className={styles.headline}>
              Tools, libraries, and{' '}
              <span className="serif-italic">working methods.</span>
            </h1>

            <p className={styles.lead}>
              A plain register of the languages, analysis libraries, machine
              learning frameworks, and reporting tools listed in the portfolio.
              Where an entry appears verbatim in a project record, the
              connection is noted alongside it.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.indexSection} aria-label="Technology index">
        <Container>
          <div className={styles.categoryList}>
            {INSTRUMENT_CATEGORIES.map((category) => (
              <article key={category.index} className={styles.categoryBlock}>
                <header className={styles.categoryHeader}>
                  <div className={styles.categoryIndexRow}>
                    <span className={styles.categoryIndex}>
                      {category.index}
                    </span>
                    <span className={styles.categoryCount}>
                      {category.entries.length}{' '}
                      {category.entries.length === 1 ? 'entry' : 'entries'}
                    </span>
                  </div>
                  <h2 className={styles.categoryName}>{category.name}</h2>
                </header>

                <ul className={styles.entryList}>
                  {category.entries.map((entry, idx) => (
                    <li key={entry.name} className={styles.entryRow}>
                      <span className={styles.entryNumber}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className={styles.entryBody}>
                        <span className={styles.entryName}>{entry.name}</span>
                        {entry.projects && entry.projects.length > 0 ? (
                          <span className={styles.entryProjects}>
                            {entry.projects.join(', ')}
                          </span>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        className={styles.connectionsBand}
        aria-labelledby="project-connections-heading"
      >
        <Container>
          <div className={styles.connectionsHeader}>
            <SectionLabel index="02.1" inverse>
              Cross-Reference
            </SectionLabel>
            <div>
              <h2
                id="project-connections-heading"
                className={styles.connectionsHeading}
              >
                Where these appear in <span className="serif-italic">Builds</span>
              </h2>
              <p className={styles.connectionsNote}>
                Only exact matches between the four categories above and each
                project&apos;s listed technologies are shown here. Projects may
                also use additional tools documented in the Builds archive.
              </p>
            </div>
          </div>

          <ul className={styles.connectionList}>
            {INSTRUMENT_PROJECT_LINKS.map((project) => (
              <li key={project.title} className={styles.connectionRow}>
                <span className={styles.connectionYear}>{project.year}</span>
                <span className={styles.connectionTitle}>{project.title}</span>
                <span className={styles.connectionTools}>
                  {project.matchedInstruments.join(' · ')}
                </span>
              </li>
            ))}
          </ul>

          <div className={styles.connectionsFooter}>
            <TextLink to="/builds" className={styles.inverseLink}>
              Explore Builds archive
            </TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
