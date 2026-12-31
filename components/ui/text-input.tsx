import { Input, InputClear, InputGroup } from "@ui-sdk/react/input";
import { type LucideIcon, XIcon } from "lucide-react";
import type { ComponentProps } from "react";

interface TextInputProps extends Omit<
  ComponentProps<typeof Input>,
  "className" | "type" | "children"
> {
  Icon: LucideIcon;
  children?: React.ReactNode;
}

export function TextInput({ Icon, children, ...props }: TextInputProps) {
  return (
    <InputGroup className="flex h-control min-w-0 flex-1 items-center gap-2.5 rounded-control bg-muted pl-3.5 focus-within:outline-2 focus-within:outline-ring">
      <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      <Input
        {...props}
        type="text"
        autoComplete="off"
        className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
      />
      {children}
      <InputClear
        aria-label="Clear"
        className="grid size-control shrink-0 place-items-center text-muted-foreground transition-colors hover:text-foreground"
      >
        <XIcon aria-hidden className="size-4" />
      </InputClear>
    </InputGroup>
  );
}
