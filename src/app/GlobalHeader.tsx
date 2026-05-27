import { Code2, PanelsTopLeft } from "lucide-react";
import type { JSX } from "react";
import { NavLink } from "react-router-dom";
import styles from "../App.module.css";

const categories = [
  {
    label: "UI Components",
    path: "/ui-components/tabs",
    icon: PanelsTopLeft,
  },
  {
    label: "React Coding Patterns",
    path: "/react-coding-patterns",
    icon: Code2,
  },
];

export function GlobalHeader(): JSX.Element {
  return (
    <header className={styles.header}>
      <div>
        <h1>Pattern Lab</h1>
        <p>
          A focused lab for learning UI components and React coding patterns
          through practical, interview-friendly implementations.
        </p>
      </div>

      <nav className={styles.categoryNav} aria-label="Global categories">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <NavLink
              key={category.path}
              to={category.path}
              className={({ isActive }) =>
                isActive
                  ? `${styles.categoryLink} ${styles.categoryLinkActive}`
                  : styles.categoryLink
              }
            >
              <Icon aria-hidden="true" size={18} strokeWidth={2.2} />
              <span>{category.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}
