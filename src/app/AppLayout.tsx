import type { JSX } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { componentCatalog } from "./componentCatalog";
import styles from "../App.module.css";

export function AppLayout(): JSX.Element {
  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <div>
          <h1>UI Components Lab</h1>
          <p>
            A focused component lab for learning core mechanics without
            production-level complexity, but still with APIs, state,
            accessibility basics, and TypeScript types.
          </p>
        </div>
        <span className={styles.badge}>React + TypeScript</span>
      </header>

      <div className={styles.grid}>
        <nav className={styles.nav} aria-label="Components">
          {componentCatalog.map((component) => (
            <NavLink
              key={component.id}
              to={component.path}
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.navLinkActive}`
                  : styles.navLink
              }
            >
              {component.label}
            </NavLink>
          ))}
        </nav>

        <Outlet />
      </div>
    </main>
  );
}
