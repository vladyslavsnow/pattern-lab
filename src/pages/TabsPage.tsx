import { useState, type JSX } from "react";
import { ComponentPage } from "../app/ComponentPage";
import { Showcase } from "../app/Showcase";
import {
  ControlledTabs,
  SimpleTabs,
  Tab,
  UncontrolledTabs,
} from "../components/Tabs/Tabs";
import { learningTopics } from "../data/learningContent";

export function TabsPage(): JSX.Element {
  const [controlledTab, setControlledTab] = useState(1);

  return (
    <ComponentPage componentId="tabs">
      <Showcase title="Simple props API">
        <SimpleTabs
          labels={learningTopics.map((topic) => topic.title)}
          contents={learningTopics.map((topic) => topic.content)}
        />
      </Showcase>

      <Showcase title="Controlled compound API">
        <ControlledTabs activeIndex={controlledTab} onChange={setControlledTab}>
          <Tab title="Home">Home content controlled by parent.</Tab>
          <Tab title="Profile">Profile content controlled by parent.</Tab>
          <Tab title="Settings">Settings content controlled by parent.</Tab>
        </ControlledTabs>
      </Showcase>

      <Showcase title="Uncontrolled compound API">
        <UncontrolledTabs>
          <Tab title="HTML">Internal activeIndex starts from zero.</Tab>
          <Tab title="CSS">Tabs inject isActive and onClick into child.</Tab>
          <Tab title="JS">Parent does not know which tab is active.</Tab>
        </UncontrolledTabs>
      </Showcase>
    </ComponentPage>
  );
}
