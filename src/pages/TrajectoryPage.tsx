import { PageNavigation } from '../components/layout/PageNavigation';
import { PAGE_NAV_ITEMS } from '../data/navigation';
import { PageShell } from './PageShell';

export function TrajectoryPage() {
  return (
    <>
      <PageShell
        index="04"
        label="Section"
        title="Trajectory"
        description="Route shell ready. Content for Trajectory will be implemented in a later stage."
      />
      <PageNavigation
        previous={PAGE_NAV_ITEMS.builds}
        next={PAGE_NAV_ITEMS.credentials}
      />
    </>
  );
}
