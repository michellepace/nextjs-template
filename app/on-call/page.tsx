import type { Metadata } from "next";
import { OnCallScreen } from "@/components/on-call/on-call-screen";

export const metadata: Metadata = { title: "On call" };

export default function OnCallPage() {
  return <OnCallScreen />;
}
