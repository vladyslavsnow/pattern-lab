import type { JSX, ReactNode } from "react";
import type { ComponentKey } from "./componentCatalog";
import { getComponentMeta } from "./componentCatalog";
import styles from "../App.module.css";

type ComponentPageProps = {
  componentId: ComponentKey;
  children: ReactNode;
};

export function ComponentPage({
  componentId,
  children,
}: ComponentPageProps): JSX.Element {
  const meta = getComponentMeta(componentId);

  return (
    <section className={styles.panel}>
      <article className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>{meta.label}</h2>
            <p className={styles.sectionText}>{meta.intro}</p>
          </div>
        </div>

        <div className={styles.showcaseList}>{children}</div>
      </article>

      <article className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Key points to pay attention to and be aware of
        </h2>
        <ul className={styles.notes}>
          {meta.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
