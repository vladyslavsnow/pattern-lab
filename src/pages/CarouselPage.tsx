import type { JSX } from "react";
import { ComponentPage } from "../app/ComponentPage";
import { Showcase } from "../app/Showcase";
import { Carousel } from "../components/Carousel/Carousel";

const carouselSlides = [
  {
    id: "state",
    title: "State first",
    description:
      "The component stores the current slide index and renders the UI from that state.",
    background: "linear-gradient(135deg, #174ea6, #0f9d58)",
  },
  {
    id: "movement",
    title: "Move the track",
    description:
      "The track remains a flex row, while the viewport hides everything outside the frame.",
    background: "linear-gradient(135deg, #7a3e9d, #d93025)",
  },
  {
    id: "controls",
    title: "Controls are just setters",
    description:
      "Previous, next, and dot controls only compute the next activeIndex.",
    background: "linear-gradient(135deg, #0b6b7a, #f29900)",
  },
];

export function CarouselPage(): JSX.Element {
  return (
    <ComponentPage componentId="carousel">
      <Showcase title="Track + viewport">
        <Carousel slides={carouselSlides} />
      </Showcase>
    </ComponentPage>
  );
}
