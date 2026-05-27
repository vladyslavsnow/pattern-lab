import type { JSX } from "react";
import { CompoundTabsView } from "./CompoundTabsView";
import type { ControlledTabsProps } from "./types";

export function ControlledTabs({
  activeIndex,
  onChange,
  children,
}: ControlledTabsProps): JSX.Element {
  return (
    <CompoundTabsView
      ariaLabel="Controlled tabs"
      activeIndex={activeIndex}
      onChange={onChange}
    >
      {children}
    </CompoundTabsView>
  );
}
