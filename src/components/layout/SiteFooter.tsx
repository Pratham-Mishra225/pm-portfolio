import { Container } from '../ui/Container';
import { Divider } from '../ui/Divider';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Divider tone="subtle" />
      <Container>
        <div className={styles.inner}>
          <p className={styles.identity}>pm-portfolio</p>
          <p className={styles.note}>Personal engineering publication</p>
        </div>
      </Container>
    </footer>
  );
}
