import { Box } from "lucide-react";
import type { JSX } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { componentCatalog } from "./componentCatalog";
import styles from "../App.module.css";

export function UIComponentsLayout(): JSX.Element {
  return (
    <div className={styles.grid}>
      <nav className={styles.nav} aria-label="UI components">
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
            <Box aria-hidden="true" size={16} strokeWidth={2.2} />
            <span>{component.label}</span>
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </div>
  );
}
