import { useMemo, useState, type JSX } from "react";
import { ComponentPage } from "../app/ComponentPage";
import { Showcase } from "../app/Showcase";
import {
  BasicDropdown,
  CompoundDropdown,
  type DropdownItem,
} from "../components/Dropdown/Dropdown";

export function DropdownPage(): JSX.Element {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("save");

  const dropdownItems = useMemo<DropdownItem[]>(
    () => [
      { id: "new", label: "New File" },
      { id: "save", label: "Save" },
      { id: "delete", label: "Delete", disabled: true },
    ],
    [],
  );

  return (
    <ComponentPage componentId="dropdown">
      <Showcase title="Uncontrolled / controlled in one API">
        <BasicDropdown
          label="Actions"
          items={dropdownItems}
          open={dropdownOpen}
          selectedId={selectedAction}
          onOpenChange={setDropdownOpen}
          onSelect={(item) => setSelectedAction(item.id)}
        />
      </Showcase>

      <Showcase title="Compound children API">
        <CompoundDropdown.Root>
          <CompoundDropdown.Trigger>More actions</CompoundDropdown.Trigger>
          <CompoundDropdown.Content>
            <CompoundDropdown.Item>Duplicate</CompoundDropdown.Item>
            <CompoundDropdown.Item>Archive</CompoundDropdown.Item>
            <CompoundDropdown.Item disabled>Delete</CompoundDropdown.Item>
          </CompoundDropdown.Content>
        </CompoundDropdown.Root>
      </Showcase>
    </ComponentPage>
  );
}
