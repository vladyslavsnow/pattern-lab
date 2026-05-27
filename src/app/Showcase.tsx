import type { JSX, ReactNode } from "react";
import styles from "../App.module.css";

type ShowcaseProps = {
  title: string;
  children: ReactNode;
};

export function Showcase({ title, children }: ShowcaseProps): JSX.Element {
  return (
    <section className={styles.showcase}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}
