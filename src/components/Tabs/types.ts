import type { ReactElement, ReactNode } from "react";

export type SimpleTabsProps = {
  labels: string[];
  contents: ReactNode[];
};

export type TabProps = {
  title: string;
  children?: ReactNode;
};

export type TabElement = ReactElement<TabProps>;

export type UncontrolledTabsProps = {
  children: TabElement | TabElement[];
};

export type ControlledTabsProps = {
  activeIndex: number;
  onChange: (index: number) => void;
  children: TabElement | TabElement[];
};
