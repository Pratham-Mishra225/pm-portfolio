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
              A plain register of the languages, analysis libraries, machine
              learning frameworks, and reporting tools used across my work.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.indexSection} aria-label="Technology index">
        <Container>
          <div className={styles.categoryList}>
            {INSTRUMENT_CATEGORIES.map((category) => (
              <article key={category.label} className={styles.categoryRow}>
                <p className={styles.categoryMeta}>{category.label}</p>

                <div className={styles.rowContent}>
                  <h2 className={styles.categoryName}>{category.name}</h2>

                  <div className={styles.techGroup}>
                    <p className={styles.primaryTech}>{category.primary}</p>
                    <p className={styles.secondaryTech}>
                      {category.secondary.join(', ')}
                    </p>
                  </div>
                </div>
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
