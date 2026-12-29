import { ArrowUpRight } from 'lucide-react';
import { PageNavigation } from '../components/layout/PageNavigation';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { CREDENTIAL_ENTRIES } from '../data/credentialsContent';
import { PAGE_NAV_ITEMS } from '../data/navigation';
import styles from './CredentialsPage.module.css';

export function CredentialsPage() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="credentials-heading">
        <Container>
          <div className={styles.introTop}>
            <SectionLabel index="05">/ Credentials</SectionLabel>
          </div>

          <div className={styles.introGrid}>
            <h1 id="credentials-heading" className={styles.headline}>
              Proof of <span className="serif-italic">learning.</span>
            </h1>

            <p className={styles.lead}>
              A numbered register of completed courses and certifications
              recorded in this portfolio.
            </p>
          </div>
        </Container>
      </section>

      <section
        className={styles.registerSection}
        aria-label="Credentials register"
      >
        <Container>
          <ol className={styles.register}>
            {CREDENTIAL_ENTRIES.map((entry) => (
              <li key={entry.index} className={styles.entry}>
                <div className={styles.metaRow}>
                  <span className={styles.index}>{entry.index}</span>
                  {entry.category ? (
                    <span className={styles.metaItem}>{entry.category}</span>
                  ) : null}
                  <span className={styles.metaItem}>{entry.status}</span>
                  <span className={styles.metaItem}>{entry.year}</span>
                </div>

                <h2 className={styles.title}>{entry.title}</h2>

                <div className={styles.issuerRow}>
                  <p className={styles.issuer}>{entry.issuer}</p>

                  {entry.verifyUrl ? (
                    <a
                      href={entry.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.verifyLink}
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <PageNavigation previous={PAGE_NAV_ITEMS.trajectory} />
    </>
  );
}
