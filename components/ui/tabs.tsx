import {
  TabsList as BaseTabsList,
  TabsPanel as BaseTabsPanel,
  TabsTab as BaseTabsTab,
} from "@ui-sdk/react/tabs";
import type { ComponentProps } from "react";
import { focusRing } from "./styles";

export { Tabs } from "@ui-sdk/react/tabs";

export function TabsList(props: ComponentProps<typeof BaseTabsList>) {
  return (
    <BaseTabsList {...props} className="flex gap-6 border-b border-border" />
  );
}

export function TabsTab(props: ComponentProps<typeof BaseTabsTab>) {
  return (
    <BaseTabsTab
      {...props}
      className={`-mb-px cursor-pointer rounded-t-control border-b-2 border-transparent px-1 py-3 font-medium text-muted-foreground hover:text-foreground data-selected:border-primary data-selected:text-foreground ${focusRing}`}
    />
  );
}

export function TabsPanel(props: ComponentProps<typeof BaseTabsPanel>) {
  return (
    <BaseTabsPanel {...props} className={`rounded-control pt-6 ${focusRing}`} />
  );
}
