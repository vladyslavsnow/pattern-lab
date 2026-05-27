import type { JSX } from "react";
import { ComponentPage } from "../app/ComponentPage";
import { Showcase } from "../app/Showcase";
import { Autocomplete } from "../components/Autocomplete/Autocomplete";
import { frameworkOptions } from "../data/learningContent";

export function AutocompletePage(): JSX.Element {
  return (
    <ComponentPage componentId="autocomplete">
      <Showcase title="Combobox basics">
        <Autocomplete
          label="Framework"
          options={frameworkOptions}
          placeholder="Search framework..."
        />
      </Showcase>
    </ComponentPage>
  );
}
