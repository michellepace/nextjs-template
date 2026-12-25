import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker as BaseDatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from "@ui-sdk/react/date-picker";
import { buttonStyles } from "./button";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "./icons";
import { focusRing, inputStyles, popupStyles } from "./styles";

export function DatePicker({
  value,
  onValueChange,
  min,
  required,
}: {
  value: string | null;
  onValueChange: (value: string | null) => void;
  min?: string;
  required?: boolean;
}) {
  return (
    <BaseDatePicker
      locale="en-GB"
      min={min}
      required={required}
      value={value}
      onValueChange={(next) =>
        onValueChange(typeof next === "string" ? next : null)
      }
    >
      <div className="flex gap-2">
        <DatePickerInput placeholder="DD/MM/YYYY" className={inputStyles} />
        <DatePickerTrigger className={buttonStyles("secondary", "icon")}>
          <CalendarIcon />
        </DatePickerTrigger>
      </div>
      <DatePickerContent sideOffset={6} className={`${popupStyles} p-3`}>
        <div className="mb-2 flex items-center justify-between">
          <CalendarPrevious className={buttonStyles("ghost", "icon")}>
            <ChevronLeftIcon />
          </CalendarPrevious>
          <CalendarHeading className="text-sm font-semibold" />
          <CalendarNext className={buttonStyles("ghost", "icon")}>
            <ChevronRightIcon />
          </CalendarNext>
        </div>
        <CalendarGrid>
          <CalendarWeekdays>
            {(index) => (
              <CalendarWeekday
                index={index}
                className="size-10 text-xs font-medium text-muted-foreground"
              />
            )}
          </CalendarWeekdays>
          <CalendarWeeks>
            {(cell) => (
              <CalendarDay
                value={cell.date}
                className={`size-10 cursor-pointer rounded-control text-center text-sm tabular-nums hover:bg-muted data-disabled:cursor-not-allowed data-disabled:text-muted-foreground data-disabled:line-through data-outside:text-muted-foreground data-selected:bg-primary data-selected:text-primary-foreground data-today:font-bold data-today:underline ${focusRing}`}
              />
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </DatePickerContent>
    </BaseDatePicker>
  );
}
