import type { Metadata } from "next";
import { AdmitScreen } from "@/components/admit/admit-screen";

export const metadata: Metadata = { title: "Admit a patient" };

export default function AdmitPage() {
  return <AdmitScreen />;
}
