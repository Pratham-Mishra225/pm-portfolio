import { PageNavigation } from '../components/layout/PageNavigation';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { PAGE_NAV_ITEMS } from '../data/navigation';
import { TRAJECTORY_ENTRIES } from '../data/trajectoryContent';
import styles from './TrajectoryPage.module.css';

export function TrajectoryPage() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="trajectory-heading">
        <Container>
          <div className={styles.introTop}>
            <SectionLabel index="04">/ Trajectory</SectionLabel>
          </div>

          <div className={styles.introGrid}>
            <h1 id="trajectory-heading" className={styles.headline}>
              Experience,{' '}
              <span className="serif-italic">recorded in order.</span>
            </h1>

            <p className={styles.lead}>
              Roles and internships completed so far, listed with their
              recorded dates, organizations, and responsibilities.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.timelineSection} aria-label="Experience timeline">
        <Container>
          <ol className={styles.timeline}>
            {TRAJECTORY_ENTRIES.map((entry) => (
              <li key={entry.index} className={styles.entry}>
                <span className={styles.marker} aria-hidden="true" />

                <div className={styles.dateColumn}>
                  <span className={styles.duration}>{entry.duration}</span>
                  <span className={styles.location}>{entry.location}</span>
                </div>

                <div className={styles.contentColumn}>
                  <h2 className={styles.role}>{entry.role}</h2>
                  <p className={styles.organization}>{entry.organization}</p>

                  <ul className={styles.highlights}>
                    {entry.highlights.map((item) => (
                      <li key={item} className={styles.highlightItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <PageNavigation
        previous={PAGE_NAV_ITEMS.builds}
        next={PAGE_NAV_ITEMS.credentials}
      />
    </>
  );
}
