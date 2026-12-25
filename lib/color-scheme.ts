import { createColorScheme, createLocalStorage } from "@ui-sdk/core";

export const colorScheme = createColorScheme({
  storage: createLocalStorage("color-scheme"),
  global: true,
});
