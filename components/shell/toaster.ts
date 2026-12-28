import { createToaster } from "@ui-sdk/react/toast";

export const toast = createToaster({ duration: 8000 });

export function clearToastsOnPhone(isOpening: boolean) {
  if (isOpening && !matchMedia("(min-width: 48rem)").matches) toast.dismiss();
}
