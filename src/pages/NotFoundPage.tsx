import { TextLink } from '../components/ui/TextLink';
import { PageShell } from './PageShell';

export function NotFoundPage() {
  return (
    <PageShell
      label="404"
      title="Page not found"
      description="The requested route does not exist."
    >
      <TextLink to="/">Return to Index</TextLink>
    </PageShell>
  );
}
