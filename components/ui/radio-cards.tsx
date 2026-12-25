import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio";
import { focusRing } from "./styles";

export function RadioCards<T extends string>({
  options,
  value,
  onValueChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onValueChange: (value: T) => void;
}) {
  return (
    <RadioGroup<T>
      value={value}
      onValueChange={(next) => next && onValueChange(next)}
      className="grid grid-cols-3 gap-2"
    >
      {options.map((option) => (
        <label
          key={option.value}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-control border border-input px-2 text-sm has-data-checked:border-primary has-data-checked:bg-muted has-data-checked:font-medium sm:px-3"
        >
          <Radio
            value={option.value}
            className={`flex size-4 shrink-0 items-center justify-center rounded-full border border-input data-checked:border-primary ${focusRing}`}
          >
            <RadioIndicator className="size-2 rounded-full bg-primary" />
          </Radio>
          {option.label}
        </label>
      ))}
    </RadioGroup>
  );
}
