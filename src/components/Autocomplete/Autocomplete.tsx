import { useMemo, useState } from "react";
import type { JSX } from "react";
import type { SelectOption } from "../../data/learningContent";
import styles from "./Autocomplete.module.css";

export type AutocompleteProps = {
  options: SelectOption[];
  label: string;
  placeholder?: string;
};

export function Autocomplete({
  options,
  label,
  placeholder = "Search...",
}: AutocompleteProps): JSX.Element {
  const [query, setQuery] = useState("");
  const [selectedOption, setSelectedOption] = useState<SelectOption | null>(
    null,
  );
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return [];

    const startsWith = options.filter((option) =>
      option.label.toLowerCase().startsWith(normalizedQuery),
    );

    const includes = options.filter((option) => {
      const labelValue = option.label.toLowerCase();

      return (
        !labelValue.startsWith(normalizedQuery) &&
        labelValue.includes(normalizedQuery)
      );
    });

    return [...startsWith, ...includes].slice(0, 10);
  }, [options, query]);

  const selectOption = (option: SelectOption): void => {
    setSelectedOption(option);
    setQuery(option.label);
    setOpen(false);
    setHighlightedIndex(0);
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    setQuery(event.target.value);
    setSelectedOption(null);
    setOpen(true);
    setHighlightedIndex(0);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ): void => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setHighlightedIndex((current) =>
        Math.min(current + 1, filteredOptions.length - 1),
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((current) => Math.max(current - 1, 0));
    }

    if (event.key === "Enter") {
      const option = filteredOptions[highlightedIndex];

      if (option) {
        event.preventDefault();
        selectOption(option);
      }
    }

    if (event.key === "Escape") {
      setOpen(false);
    }
  };

  const showMenu = open && query.trim().length > 0;

  return (
    <div className={styles.autocomplete}>
      <label className={styles.label} htmlFor="framework-search">
        {label}
      </label>

      <input
        id="framework-search"
        className={styles.input}
        value={query}
        onChange={handleInputChange}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-expanded={showMenu}
        aria-autocomplete="list"
      />

      {showMenu && (
        <div className={styles.menu} role="listbox">
          {filteredOptions.length === 0 && (
            <div className={styles.state}>No results</div>
          )}

          {filteredOptions.map((option, index) => {
            const isHighlighted = index === highlightedIndex;
            const isSelected = selectedOption?.id === option.id;

            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={
                  isHighlighted
                    ? `${styles.option} ${styles.optionHighlighted}`
                    : styles.option
                }
                onMouseDown={(event) => {
                  event.preventDefault();
                  selectOption(option);
                }}
              >
                <span>{option.label}</span>
                {isSelected && <span aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
