import type { ReactNode } from "react";

export type LearningTopic = {
  id: string;
  title: string;
  content: ReactNode;
};

export const learningTopics: LearningTopic[] = [
  {
    id: "html",
    title: "HTML",
    content:
      "HTML defines document structure: headings, buttons, forms, lists, and semantic meaning.",
  },
  {
    id: "css",
    title: "CSS",
    content:
      "CSS describes visual presentation, layout, states, responsive behavior, and animations.",
  },
  {
    id: "javascript",
    title: "JavaScript",
    content:
      "JavaScript manages state, events, data, and interactive behavior in the interface.",
  },
];

export type SelectOption = {
  id: string;
  label: string;
};

export const frameworkOptions: SelectOption[] = [
  { id: "react", label: "React" },
  { id: "redux", label: "Redux" },
  { id: "react-query", label: "TanStack React Query" },
  { id: "next", label: "Next.js" },
  { id: "vue", label: "Vue" },
  { id: "angular", label: "Angular" },
  { id: "svelte", label: "Svelte" },
  { id: "solid", label: "Solid" },
];
