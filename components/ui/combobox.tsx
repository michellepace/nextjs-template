import {
  Combobox as BaseCombobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox";
import { labelStyles } from "./field";
import { CheckIcon, ChevronDownIcon, XIcon } from "./icons";
import { inputStyles, popupStyles } from "./styles";

const adornment =
  "flex size-8 cursor-pointer items-center justify-center rounded-control text-muted-foreground hover:bg-muted hover:text-foreground";

export function Combobox({
  label,
  placeholder,
  emptyMessage,
  options,
  value,
  onValueChange,
}: {
  label: string;
  placeholder: string;
  emptyMessage: string;
  options: string[];
  value: string | null;
  onValueChange: (value: string | null) => void;
}) {
  return (
    <BaseCombobox
      value={value}
      onValueChange={(next) => onValueChange(next)}
      autoHighlight
    >
      <div className="flex flex-col gap-1.5">
        <ComboboxLabel className={labelStyles}>{label}</ComboboxLabel>
        <div className="relative">
          <ComboboxInput
            placeholder={placeholder}
            className={`${inputStyles} pr-18`}
          />
          <div className="absolute inset-y-0 right-1 flex items-center">
            <ComboboxClear
              aria-label={`Clear ${label.toLowerCase()}`}
              className={adornment}
            >
              <XIcon />
            </ComboboxClear>
            <ComboboxTrigger
              aria-label={`Show ${label.toLowerCase()} options`}
              className={adornment}
            >
              <ChevronDownIcon />
            </ComboboxTrigger>
          </div>
        </div>
      </div>
      <ComboboxContent
        sideOffset={6}
        className={`${popupStyles} max-h-(--available-height) w-(--anchor-width) overflow-y-auto p-1`}
      >
        <ComboboxEmpty className="text-sm text-muted-foreground data-empty:px-3 data-empty:py-2">
          {emptyMessage}
        </ComboboxEmpty>
        <ComboboxList>
          {options.map((option) => (
            <ComboboxItem
              key={option}
              value={option}
              className="flex cursor-pointer items-center justify-between gap-2 rounded-control px-3 py-2 text-sm data-highlighted:bg-primary data-highlighted:text-primary-foreground data-selected:font-semibold"
            >
              {option}
              <ComboboxItemIndicator>
                <CheckIcon />
              </ComboboxItemIndicator>
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </BaseCombobox>
  );
}
