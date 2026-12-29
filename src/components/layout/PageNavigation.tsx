import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PageNavItem } from '../../data/navigation';
import { Container } from '../ui/Container';
import styles from './PageNavigation.module.css';

export interface PageNavigationProps {
  previous: PageNavItem;
  next?: PageNavItem;
}

export function PageNavigation({ previous, next }: PageNavigationProps) {
  const navClassName = [
    styles.nav,
    next ? styles.twoColumn : styles.singleColumn,
  ].join(' ');

  return (
    <section className={styles.section} aria-label="Adjacent pages">
      <Container>
        <nav className={navClassName} aria-label="Page navigation">
          <Link
            to={previous.to}
            rel="prev"
            className={[styles.link, styles.prevLink].join(' ')}
          >
            <span className={styles.metaRow}>
              <ArrowLeft size={16} aria-hidden="true" className={styles.arrow} />
              <span className={styles.index}>{previous.index}</span>
            </span>
            <span className={styles.body}>
              <span className={styles.title}>{previous.title}</span>
              <span className={styles.description}>{previous.description}</span>
            </span>
          </Link>

          {next ? (
            <Link
              to={next.to}
              rel="next"
              className={[styles.link, styles.nextLink].join(' ')}
            >
              <span className={[styles.metaRow, styles.nextMetaRow].join(' ')}>
                <span className={styles.index}>{next.index}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className={styles.arrow}
                />
              </span>
              <span className={[styles.body, styles.nextBody].join(' ')}>
                <span className={styles.title}>{next.title}</span>
                <span className={styles.description}>{next.description}</span>
              </span>
            </Link>
          ) : null}
        </nav>
      </Container>
    </section>
  );
}
