import type { ComponentProps } from "react";

export type Unstyled<Part extends React.ElementType> = Omit<
  ComponentProps<Part>,
  "className"
>;
