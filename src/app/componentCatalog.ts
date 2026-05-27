export type ComponentKey =
  | "tabs"
  | "accordion"
  | "autocomplete"
  | "carousel"
  | "dropdown"
  | "modal";

export type ComponentMeta = {
  id: ComponentKey;
  path: string;
  label: string;
  intro: string;
  notes: string[];
};

export const componentCatalog: ComponentMeta[] = [
  {
    id: "tabs",
    path: "/ui-components/tabs",
    label: "Tabs",
    intro:
      "The core idea: keep an activeIndex, render a list of buttons, and show the panel for the selected index.",
    notes: [
      "The simple version receives labels and contents.",
      "The compound version works through children and cloneElement.",
      "The controlled version keeps activeIndex in the parent.",
    ],
  },
  {
    id: "accordion",
    path: "/ui-components/accordion",
    label: "Accordion",
    intro:
      "Accordion stores open sections by id, so behavior does not break when the list order changes.",
    notes: [
      "Record<string, boolean> works well for multiple-open mode.",
      "Single-open mode can be handled with one activeId.",
      "Each section trigger should expose aria-expanded and aria-controls.",
    ],
  },
  {
    id: "autocomplete",
    path: "/ui-components/autocomplete",
    label: "Autocomplete",
    intro:
      "Autocomplete connects input state, filtering, highlightedIndex, and option selection.",
    notes: [
      "useMemo is useful for a derived list, not for storing selected data.",
      "onMouseDown lets the option be selected before input blur runs.",
      "Keyboard minimum: ArrowUp, ArrowDown, Enter, Escape.",
    ],
  },
  {
    id: "carousel",
    path: "/ui-components/carousel",
    label: "Carousel",
    intro:
      "Carousel usually stores activeIndex and moves the track with translateX.",
    notes: [
      "Previous and next should either loop or become correctly disabled.",
      "Dots are direct navigation to a specific slide.",
      "More advanced versions add swipe, autoplay, and virtual slides.",
    ],
  },
  {
    id: "dropdown",
    path: "/ui-components/dropdown",
    label: "Dropdown Menu",
    intro:
      "Dropdown almost always starts with triggerRef, menuRef, open state, and close handlers.",
    notes: [
      "Close on item selection, outside pointerdown, and Escape.",
      "An absolute-positioned menu needs a position: relative parent.",
      "Portal or fixed-position versions must account for scroll, resize, and stacking contexts.",
    ],
  },
  {
    id: "modal",
    path: "/ui-components/modal",
    label: "Modal Dialog",
    intro:
      "Modal is usually better as a controlled component: the parent owns open, while the modal owns dialog behavior.",
    notes: [
      "It is usually rendered in a portal to avoid parent overflow clipping.",
      "Escape and backdrop clicks close the dialog through onClose.",
      "After close, focus should return to the element that opened the modal.",
    ],
  },
];

export function getComponentMeta(id: ComponentKey): ComponentMeta {
  const meta = componentCatalog.find((component) => component.id === id);

  if (!meta) {
    throw new Error(`Unknown component page: ${id}`);
  }

  return meta;
}
