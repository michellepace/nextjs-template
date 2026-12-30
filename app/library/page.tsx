import type { Metadata } from "next";
import { ComingNext } from "@/components/coming-next";

export const metadata: Metadata = { title: "Library" };

export default function LibraryPage() {
  return (
    <ComingNext
      title="Library"
      description="Coming next: every workout you've saved, by type."
    />
  );
}
