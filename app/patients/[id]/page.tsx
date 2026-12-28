import type { Metadata } from "next";
import { Suspense } from "react";
import { ChartScreen } from "@/components/chart/chart-screen";

export const metadata: Metadata = { title: "Patient chart" };

export default function ChartPage({ params }: PageProps<"/patients/[id]">) {
  return (
    <Suspense fallback={<p>Fetching the chart…</p>}>
      {params.then(({ id }) => (
        <ChartScreen key={id} patientId={id} />
      ))}
    </Suspense>
  );
}
