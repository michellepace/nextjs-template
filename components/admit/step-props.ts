import type { Draft } from "@/components/admit/draft";

export interface StepProps {
  draft: Draft;
  onChange: (change: Partial<Draft>) => void;
}
