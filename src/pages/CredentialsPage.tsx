import { PageNavigation } from '../components/layout/PageNavigation';
import { PAGE_NAV_ITEMS } from '../data/navigation';
import { PageShell } from './PageShell';

export function CredentialsPage() {
  return (
    <>
      <PageShell
        index="05"
        label="Section"
        title="Credentials"
        description="Route shell ready. Content for Credentials will be implemented in a later stage."
      />
      <PageNavigation previous={PAGE_NAV_ITEMS.trajectory} />
    </>
  );
}
