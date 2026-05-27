import { Play } from "lucide-react";
import type { JSX } from "react";
import styles from "../App.module.css";

const patterns = [
  "Load Data",
  "Hook useQuery",
  "User Directory",
  "Product Filter",
  "Add to Cart",
  "Editable Table",
  "Booking Calendar",
  "File Uploader",
  "Theme Toggle",
  "Chat App (UI)",
  "Infinite Scroll",
  "Login Form",
  "Wizard / Funnel",
];

export function ReactCodingPatternsPage(): JSX.Element {
  return (
    <section className={styles.panel}>
      <article className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>React Coding Patterns</h2>
            <p className={styles.sectionText}>
              This category is ready for pattern exercises. Add each pattern as
              a separate route when the implementation code is available.
            </p>
          </div>
        </div>

        <div className={styles.patternList}>
          {patterns.map((pattern) => (
            <div key={pattern} className={styles.patternItem}>
              <Play aria-hidden="true" size={16} fill="currentColor" />
              <span>{pattern}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
