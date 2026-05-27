import { Children, isValidElement } from "react";
import type { TabElement, TabProps } from "./types";

export function getTabElements(children: TabElement | TabElement[]): TabElement[] {
  return Children.toArray(children).filter((child): child is TabElement =>
    isValidElement<TabProps>(child),
  );
}

export function getSafeActiveIndex(activeIndex: number, tabsCount: number): number {
  if (tabsCount <= 0) return 0;

  return Math.min(Math.max(activeIndex, 0), tabsCount - 1);
}
