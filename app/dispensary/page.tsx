import type { Metadata } from "next";
import { DispensaryScreen } from "@/components/dispensary/dispensary-screen";

export const metadata: Metadata = { title: "Dispensary" };

export default function DispensaryPage() {
  return <DispensaryScreen />;
}
