import { useState, type JSX } from "react";
import { TabButton } from "./TabButton";
import type { SimpleTabsProps } from "./types";
import styles from "./Tabs.module.css";

export function SimpleTabs({ labels, contents }: SimpleTabsProps): JSX.Element {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className={styles.tabs}>
      <div className={styles.list} role="tablist" aria-label="Simple tabs">
        {labels.map((label, index) => (
          <TabButton
            key={label}
            active={activeTab === index}
            onClick={() => setActiveTab(index)}
          >
            {label}
          </TabButton>
        ))}
      </div>

      <div className={styles.panel} role="tabpanel">
        {contents[activeTab]}
      </div>
    </div>
  );
}
