"use client";

import { usePreference } from "@ui-sdk/react/preferences";
import { Toggle } from "@ui-sdk/react/toggle";
import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { buttonStyles } from "@/components/ui/button";
import { colorScheme } from "@/lib/color-scheme";

export function ThemeToggle() {
  const { resolved } = usePreference(colorScheme);

  return (
    <Toggle
      aria-label="Dark theme"
      className={buttonStyles("secondary", "icon")}
      pressed={resolved === "dark"}
      onPressedChange={(pressed) => colorScheme.set(pressed ? "dark" : "light")}
    >
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </Toggle>
  );
}
