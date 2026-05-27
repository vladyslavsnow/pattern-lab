import type { JSX, ReactNode } from "react";
import styles from "./Tabs.module.css";

type TabButtonProps = {
  id?: string;
  panelId?: string;
  active: boolean;
  children: ReactNode;
  onClick: () => void;
};

export function TabButton({
  id,
  panelId,
  active,
  children,
  onClick,
}: TabButtonProps): JSX.Element {
  return (
    <button
      id={id}
      type="button"
      role="tab"
      aria-controls={panelId}
      aria-selected={active}
      className={active ? `${styles.button} ${styles.buttonActive}` : styles.button}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
