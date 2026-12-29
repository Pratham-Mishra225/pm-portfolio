import { PageNavigation } from '../components/layout/PageNavigation';
import { PAGE_NAV_ITEMS } from '../data/navigation';
import { PageShell } from './PageShell';

export function BuildsPage() {
  return (
    <>
      <PageShell
        index="03"
        label="Section"
        title="Builds"
        description="Route shell ready. Content for Builds will be implemented in a later stage."
      />
      <PageNavigation
        previous={PAGE_NAV_ITEMS.instruments}
        next={PAGE_NAV_ITEMS.trajectory}
      />
    </>
  );
}
