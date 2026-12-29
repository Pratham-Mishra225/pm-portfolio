import type { ReactNode } from 'react';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import styles from './PageShell.module.css';

interface PageShellProps {
  index?: string;
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageShell({
  index,
  label,
  title,
  description,
  children,
}: PageShellProps) {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.stack}>
          <SectionLabel index={index}>{label}</SectionLabel>
          <h1 className={styles.heading}>{title}</h1>
          <p className={styles.description}>{description}</p>
          {children}
        </div>
      </Container>
    </section>
  );
}
