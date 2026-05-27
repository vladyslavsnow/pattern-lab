import type { JSX } from "react";
import { Outlet } from "react-router-dom";
import { GlobalHeader } from "./GlobalHeader";
import styles from "../App.module.css";

export function AppLayout(): JSX.Element {
  return (
    <main className={styles.shell}>
      <GlobalHeader />
      <Outlet />
    </main>
  );
}
