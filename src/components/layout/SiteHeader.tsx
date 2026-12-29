import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { Container } from '../ui/Container';
import { Divider } from '../ui/Divider';
import styles from './SiteHeader.module.css';

const MOBILE_MENU_ID = 'primary-mobile-nav';

export function SiteHeader() {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const location = useLocation();
  const menuOpen = openForPath === location.pathname;

  function closeMenu() {
    setOpenForPath(null);
  }

  function toggleMenu() {
    setOpenForPath((current) =>
      current === location.pathname ? null : location.pathname,
    );
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenForPath(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to content
      </a>

      <Container>
        <div className={styles.inner}>
          <Link to="/" className={styles.wordmark}>
            Pratham Mishra
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul className={styles.navList}>
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      [styles.navLink, isActive ? styles.navLinkActive : '']
                        .filter(Boolean)
                        .join(' ')
                    }
                  >
                    <span className={styles.navIndex}>{item.index}</span>
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={toggleMenu}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </Container>

      <Divider tone="subtle" />

      {menuOpen ? (
        <div id={MOBILE_MENU_ID} className={styles.mobilePanel}>
          <Container>
            <nav aria-label="Primary mobile">
              <ul className={styles.mobileNavList}>
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.to} className={styles.mobileNavItem}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        [
                          styles.mobileNavLink,
                          isActive ? styles.mobileNavLinkActive : '',
                        ]
                          .filter(Boolean)
                          .join(' ')
                      }
                    >
                      <span className={styles.navIndex}>{item.index}</span>
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
          <Divider tone="subtle" />
        </div>
      ) : null}
    </header>
  );
}
