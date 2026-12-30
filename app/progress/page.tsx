import type { Metadata } from "next";
import { ComingNext } from "@/components/coming-next";

export const metadata: Metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <ComingNext
      title="Progress"
      description="Coming after Library: what you've done, week by week."
    />
  );
}
