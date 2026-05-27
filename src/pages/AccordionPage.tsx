import type { JSX } from "react";
import { ComponentPage } from "../app/ComponentPage";
import { Showcase } from "../app/Showcase";
import { Accordion } from "../components/Accordion/Accordion";
import { learningTopics } from "../data/learningContent";

export function AccordionPage(): JSX.Element {
  return (
    <ComponentPage componentId="accordion">
      <Showcase title="Multiple sections">
        <Accordion items={learningTopics} />
      </Showcase>

      <Showcase title="Single section">
        <Accordion items={learningTopics} allowMultiple={false} />
      </Showcase>
    </ComponentPage>
  );
}
