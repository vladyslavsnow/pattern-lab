import type { JSX } from "react";
import { TabButton } from "./TabButton";
import { getSafeActiveIndex, getTabElements } from "./tabUtils";
import type { TabElement } from "./types";
import styles from "./Tabs.module.css";

type CompoundTabsViewProps = {
  ariaLabel: string;
  activeIndex: number;
  children: TabElement | TabElement[];
  onChange: (index: number) => void;
};

export function CompoundTabsView({
  ariaLabel,
  activeIndex,
  children,
  onChange,
}: CompoundTabsViewProps): JSX.Element {
  const tabs = getTabElements(children);
  const safeActiveIndex = getSafeActiveIndex(activeIndex, tabs.length);
  const activeTab = tabs[safeActiveIndex];

  return (
    <div className={styles.tabs}>
      <div className={styles.list} role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab, index) => {
          const tabId = `${ariaLabel}-${index}-tab`;
          const panelId = `${ariaLabel}-${index}-panel`;

          return (
            <TabButton
              key={tab.props.title}
              id={tabId}
              panelId={panelId}
              active={index === safeActiveIndex}
              onClick={() => onChange(index)}
            >
              {tab.props.title}
            </TabButton>
          );
        })}
      </div>

      <div
        id={`${ariaLabel}-${safeActiveIndex}-panel`}
        className={styles.panel}
        role="tabpanel"
        aria-labelledby={`${ariaLabel}-${safeActiveIndex}-tab`}
      >
        {activeTab?.props.children}
      </div>
    </div>
  );
}
