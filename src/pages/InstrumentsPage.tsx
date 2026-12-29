import { PageNavigation } from '../components/layout/PageNavigation';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { INSTRUMENT_CATEGORIES } from '../data/instrumentsContent';
import { PAGE_NAV_ITEMS } from '../data/navigation';
import styles from './InstrumentsPage.module.css';

export function InstrumentsPage() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="instruments-heading">
        <Container>
          <div className={styles.introTop}>
            <SectionLabel index="02">Instruments</SectionLabel>
          </div>

          <div className={styles.introGrid}>
            <h1 id="instruments-heading" className={styles.headline}>
              Tools, libraries, and{' '}
              <span className="serif-italic">working methods.</span>
            </h1>

            <p className={styles.lead}>
              A register of the languages, analysis libraries, machine
              learning frameworks, and reporting tools used across my work.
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
                  <span className={styles.categoryIndex}>{category.index}</span>
                  <h2 className={styles.categoryName}>{category.name}</h2>
                </header>

                <ul className={styles.entryList}>
                  {category.entries.map((entry, idx) => (
                    <li key={entry} className={styles.entryRow}>
                      <span className={styles.entryNumber}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={styles.entryName}>{entry}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <PageNavigation
        previous={PAGE_NAV_ITEMS.index}
        next={PAGE_NAV_ITEMS.builds}
      />
    </>
  );
}
