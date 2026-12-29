import { useParams } from 'react-router-dom';
import { TextLink } from '../../components/ui/TextLink';
import { PageShell } from '../PageShell';
import styles from '../PageShell.module.css';

const VALID_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function BuildCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const trimmedSlug = slug?.trim() ?? '';
  const hasValidSlug = trimmedSlug.length > 0 && VALID_SLUG_PATTERN.test(trimmedSlug);

  if (!hasValidSlug) {
    return (
      <PageShell
        index="03"
        label="Builds"
        title="Case study not found"
        description="This case-study route does not match a valid identifier."
      >
        <TextLink to="/builds">Return to Builds</TextLink>
      </PageShell>
    );
  }

  return (
    <PageShell
      index="03"
      label="Builds / Case Study"
      title="Case study"
      description="Route shell ready. Case-study content will be implemented in a later stage."
    >
      <p className={styles.meta}>Slug: {trimmedSlug}</p>
      <TextLink to="/builds">Return to Builds</TextLink>
    </PageShell>
  );
}
