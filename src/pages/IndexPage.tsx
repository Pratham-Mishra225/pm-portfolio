import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { TextLink } from '../components/ui/TextLink';
import {
  INDEX_EXTERNAL_LINKS,
  INDEX_FOCUS_AREAS,
  INDEX_IDENTITY,
  INDEX_METADATA,
  INDEX_SECTION_POINTERS,
} from '../data/indexContent';
import styles from './IndexPage.module.css';

export function IndexPage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="index-hero-heading">
        <Container>
          <div className={styles.heroTop}>
            <SectionLabel index="01">Index</SectionLabel>
            <p className={styles.heroTopMeta}>
              {INDEX_IDENTITY.degree} · {INDEX_IDENTITY.location}
            </p>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroMain}>
              <p className={styles.heroIdentity}>{INDEX_IDENTITY.name}</p>
              <h1 id="index-hero-heading" className={styles.heroHeadline}>
                Working with <span className="serif-italic">data,</span> models,
                and business questions.
              </h1>
            </div>

            <div className={styles.heroAside}>
              <p className={styles.heroSummary}>{INDEX_IDENTITY.summary}</p>

              <div className={styles.ctaGroup}>
                <Link to="/builds" className={styles.primaryCta}>
                  <span>Explore Builds</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>

                <div className={styles.secondaryCtas}>
                  <TextLink to="/instruments" variant="subtle">
                    Instruments
                  </TextLink>
                  <TextLink to="/trajectory" variant="subtle">
                    Trajectory
                  </TextLink>
                  <TextLink to="/credentials" variant="subtle">
                    Credentials
                  </TextLink>
                </div>
              </div>

              <div className={styles.externalRow} aria-label="External profiles">
                {INDEX_EXTERNAL_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.externalLink}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.metadataBand} aria-label="Portfolio snapshot">
        <Container>
          <dl className={styles.metadataGrid}>
            {INDEX_METADATA.map((item) => (
              <div key={item.label} className={styles.metadataCell}>
                <dt className={styles.metadataLabel}>{item.label}</dt>
                <dd className={styles.metadataValue}>{item.value}</dd>
                <dd className={styles.metadataDetail}>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className={styles.focusSection} aria-labelledby="focus-areas-heading">
        <Container>
          <div className={styles.focusHeader}>
            <SectionLabel index="02">Focus Areas</SectionLabel>
            <h2 id="focus-areas-heading" className={styles.sectionHeading}>
              Where my coursework and projects{' '}
              <span className="serif-italic">sit</span>
            </h2>
          </div>

          <ul className={styles.focusList}>
            {INDEX_FOCUS_AREAS.map((area) => (
              <li key={area.index} className={styles.focusRow}>
                <span className={styles.focusIndex}>{area.index}</span>
                <h3 className={styles.focusTitle}>{area.title}</h3>
                <p className={styles.focusItems}>{area.items.join(' · ')}</p>
              </li>
            ))}
          </ul>

          <div className={styles.focusFooter}>
            <TextLink to="/instruments">View Instruments</TextLink>
          </div>
        </Container>
      </section>

      <section className={styles.exploreSection} aria-label="Explore sections">
        <Container>
          <div className={styles.exploreGrid}>
            {INDEX_SECTION_POINTERS.map((pointer) => (
              <Link
                key={pointer.to}
                to={pointer.to}
                className={styles.exploreCard}
              >
                <div className={styles.exploreTop}>
                  <span className={styles.exploreIndex}>{pointer.index}</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className={styles.exploreArrow}
                  />
                </div>
                <div>
                  <h2 className={styles.exploreTitle}>{pointer.title}</h2>
                  <p className={styles.exploreDescription}>
                    {pointer.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
