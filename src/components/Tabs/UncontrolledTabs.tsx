import { useState, type JSX } from "react";
import { CompoundTabsView } from "./CompoundTabsView";
import type { UncontrolledTabsProps } from "./types";

export function UncontrolledTabs({
  children,
}: UncontrolledTabsProps): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <CompoundTabsView
      ariaLabel="Compound tabs"
      activeIndex={activeIndex}
      onChange={setActiveIndex}
    >
      {children}
    </CompoundTabsView>
  );
}
