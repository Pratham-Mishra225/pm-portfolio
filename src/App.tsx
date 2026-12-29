import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import { BuildCaseStudyPage } from './pages/builds/BuildCaseStudyPage';
import { BuildsPage } from './pages/BuildsPage';
import { CredentialsPage } from './pages/CredentialsPage';
import { IndexPage } from './pages/IndexPage';
import { InstrumentsPage } from './pages/InstrumentsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TrajectoryPage } from './pages/TrajectoryPage';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<IndexPage />} />
        <Route path="instruments" element={<InstrumentsPage />} />
        <Route path="builds" element={<BuildsPage />} />
        <Route path="builds/:slug" element={<BuildCaseStudyPage />} />
        <Route path="trajectory" element={<TrajectoryPage />} />
        <Route path="credentials" element={<CredentialsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
