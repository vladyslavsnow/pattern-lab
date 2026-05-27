import {
  createContext,
  type ButtonHTMLAttributes,
  type JSX,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./Dropdown.module.css";

export type DropdownItem = {
  id: string;
  label: string;
  disabled?: boolean;
  onSelect?: () => void;
};

type BasicDropdownProps = {
  label: string;
  items: DropdownItem[];
  open?: boolean;
  defaultOpen?: boolean;
  selectedId?: string;
  onOpenChange?: (open: boolean) => void;
  onSelect?: (item: DropdownItem) => void;
};

function useControllableOpen({
  open,
  defaultOpen = false,
  onOpenChange,
}: Pick<
  BasicDropdownProps,
  "open" | "defaultOpen" | "onOpenChange"
>): [boolean, (nextOpen: boolean) => void] {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const actualOpen = isControlled ? open : internalOpen;

  const setOpen = (nextOpen: boolean): void => {
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };

  return [actualOpen, setOpen];
}

export function BasicDropdown({
  label,
  items,
  open,
  defaultOpen,
  selectedId,
  onOpenChange,
  onSelect,
}: BasicDropdownProps): JSX.Element {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [actualOpen, setOpen] = useControllableOpen({
    open,
    defaultOpen,
    onOpenChange,
  });

  useEffect(() => {
    if (!actualOpen) return;

    const handlePointerDown = (event: PointerEvent): void => {
      const target = event.target as Node;

      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }

      setOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [actualOpen, setOpen]);

  const handleSelect = (item: DropdownItem): void => {
    if (item.disabled) return;

    item.onSelect?.();
    onSelect?.(item);
    setOpen(false);
  };

  return (
    <div className={styles.dropdown}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-haspopup="menu"
        aria-expanded={actualOpen}
        onClick={() => setOpen(!actualOpen)}
      >
        <span>{label}</span>
        <span aria-hidden="true">v</span>
      </button>

      {actualOpen && (
        <div ref={menuRef} className={styles.menu} role="menu">
          {items.map((item) => {
            const isSelected = item.id === selectedId;

            return (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={styles.item}
                onClick={() => handleSelect(item)}
              >
                <span>{item.label}</span>
                {isSelected && <span aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

type DropdownContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdownContext(): DropdownContextValue {
  const context = useContext(DropdownContext);

  if (!context) {
    throw new Error("Dropdown components must be used inside Dropdown.Root");
  }

  return context;
}

function Root({
  children,
  defaultOpen = false,
}: {
  children: ReactNode;
  defaultOpen?: boolean;
}): JSX.Element {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <DropdownContext.Provider value={{ open, setOpen }}>
      <div className={styles.dropdown}>{children}</div>
    </DropdownContext.Provider>
  );
}

function Trigger({ children }: { children: ReactNode }): JSX.Element {
  const { open, setOpen } = useDropdownContext();

  return (
    <button
      type="button"
      className={styles.trigger}
      aria-haspopup="menu"
      aria-expanded={open}
      onClick={() => setOpen(!open)}
    >
      <span>{children}</span>
      <span aria-hidden="true">v</span>
    </button>
  );
}

function Content({ children }: { children: ReactNode }): JSX.Element | null {
  const { open } = useDropdownContext();

  if (!open) return null;

  return (
    <div className={styles.menu} role="menu">
      {children}
    </div>
  );
}

function Item({
  children,
  onClick,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>): JSX.Element {
  const { setOpen } = useDropdownContext();

  return (
    <button
      {...props}
      type="button"
      role="menuitem"
      disabled={disabled}
      className={styles.item}
      onClick={(event) => {
        if (disabled) return;
        onClick?.(event);
        setOpen(false);
      }}
    >
      {children}
    </button>
  );
}

export const CompoundDropdown = {
  Root,
  Trigger,
  Content,
  Item,
};
