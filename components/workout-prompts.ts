import { toast } from "@ui-sdk/react/toast";

export function finishedPromptId(id: string): string {
  return `finished-${id}`;
}

export function undoPromptId(id: string): string {
  return `undo-${id}`;
}

export function dismissPrompts(id: string): void {
  toast.dismiss(finishedPromptId(id));
  toast.dismiss(undoPromptId(id));
}
