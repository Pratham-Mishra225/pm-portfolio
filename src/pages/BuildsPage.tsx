import { useState } from 'react';
import { BuildPreviewPanel } from '../components/builds/BuildPreviewPanel';
import { PageNavigation } from '../components/layout/PageNavigation';
import { Container } from '../components/ui/Container';
import { SectionLabel } from '../components/ui/SectionLabel';
import { BUILD_PROJECTS } from '../data/buildsContent';
import { PAGE_NAV_ITEMS } from '../data/navigation';
import styles from './BuildsPage.module.css';

export function BuildsPage() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    BUILD_PROJECTS[0].slug,
  );

  const selectedProject =
    BUILD_PROJECTS.find((project) => project.slug === selectedSlug) ??
    BUILD_PROJECTS[0];

  return (
    <>
      <section className={styles.intro} aria-labelledby="builds-heading">
        <Container>
          <div className={styles.introTop}>
            <SectionLabel index="03">Builds</SectionLabel>
          </div>

          <div className={styles.introGrid}>
            <h1 id="builds-heading" className={styles.headline}>
              Selected work,{' '}
              <span className="serif-italic">recorded plainly.</span>
            </h1>

            <p className={styles.lead}>
              An archive of the ten projects listed in this portfolio. Select
              any entry to inspect its recorded scope, technologies, and
              available links.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.archiveSection} aria-label="Project archive">
        <Container>
          <div className={styles.archiveLayout}>
            <ul className={styles.projectList}>
              {BUILD_PROJECTS.map((project) => {
                const isSelected = project.slug === selectedProject.slug;
                const panelId = `build-preview-${project.slug}`;

                return (
                  <li key={project.slug} className={styles.projectItem}>
                    <button
                      type="button"
                      className={[
                        styles.projectButton,
                        isSelected ? styles.projectButtonSelected : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-pressed={isSelected}
                      aria-expanded={isSelected}
                      aria-controls={panelId}
                      onClick={() => setSelectedSlug(project.slug)}
                    >
                      <span className={styles.projectIndex}>
                        {project.index}
                      </span>
                      <span className={styles.projectTitle}>
                        {project.title}
                      </span>
                      <span className={styles.projectYear}>
                        {project.year ?? ''}
                      </span>
                    </button>

                    {isSelected ? (
                      <div id={panelId} className={styles.mobilePreview}>
                        <BuildPreviewPanel
                          project={project}
                          totalCount={BUILD_PROJECTS.length}
                          headingAs="h3"
                        />
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <aside
              className={styles.desktopPreview}
              aria-label="Selected project preview"
              aria-live="polite"
            >
              <BuildPreviewPanel
                project={selectedProject}
                totalCount={BUILD_PROJECTS.length}
                headingAs="h2"
              />
            </aside>
          </div>
        </Container>
      </section>

      <PageNavigation
        previous={PAGE_NAV_ITEMS.instruments}
        next={PAGE_NAV_ITEMS.trajectory}
      />
    </>
  );
}
