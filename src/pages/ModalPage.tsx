import type { JSX } from "react";
import { ComponentPage } from "../app/ComponentPage";
import { Showcase } from "../app/Showcase";
import { ModalDemo } from "../components/Modal/Modal";

export function ModalPage(): JSX.Element {
  return (
    <ComponentPage componentId="modal">
      <Showcase title="Controlled dialog">
        <ModalDemo />
      </Showcase>
    </ComponentPage>
  );
}
