import { type ReactNode, useState } from "react";
import type { JSX } from "react";
import styles from "./Accordion.module.css";

export type AccordionItem = {
  id: string;
  title: string;
  content: ReactNode;
};

type AccordionSectionProps = {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: (id: string) => void;
};

function AccordionSection({
  item,
  isOpen,
  onToggle,
}: AccordionSectionProps): JSX.Element {
  const contentId = `${item.id}-content`;

  return (
    <section className={styles.section}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => onToggle(item.id)}
      >
        <span>{item.title}</span>
        <span
          aria-hidden="true"
          className={isOpen ? `${styles.icon} ${styles.iconOpen}` : styles.icon}
        >
          v
        </span>
      </button>

      {isOpen && (
        <div id={contentId} className={styles.content}>
          {item.content}
        </div>
      )}
    </section>
  );
}

export type AccordionProps = {
  items: AccordionItem[];
  allowMultiple?: boolean;
};

export function Accordion({
  items,
  allowMultiple = true,
}: AccordionProps): JSX.Element {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const handleToggle = (id: string): void => {
    setOpenSections((current) => {
      if (allowMultiple) {
        return {
          ...current,
          [id]: !current[id],
        };
      }

      return current[id] ? {} : { [id]: true };
    });
  };

  return (
    <div className={styles.accordion}>
      {items.map((item) => (
        <AccordionSection
          key={item.id}
          item={item}
          isOpen={Boolean(openSections[item.id])}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
}
