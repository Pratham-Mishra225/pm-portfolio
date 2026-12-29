import { Container } from '../ui/Container';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  function handleReturnToTop() {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.frame}>
          <hr className={styles.divider} />

          <div className={styles.mainRow}>
            <p className={styles.signature}>PM</p>
            <p className={styles.endNote}>End of page.</p>
          </div>

          <div className={styles.metaRow}>
            <p className={styles.metaText}>Independently made · 2026</p>
            <button
              type="button"
              className={styles.returnToTop}
              aria-label="Return to top of page"
              onClick={handleReturnToTop}
            >
              <span>Return to top</span>
              <span aria-hidden="true" className={styles.arrow}>
                ↑
              </span>
            </button>
          </div>

          <hr className={styles.divider} />

          <div className={styles.bottomRow}>
            <p className={styles.metaText}>Personal engineering publication</p>
            <p className={styles.metaText}>Vol. 01</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
