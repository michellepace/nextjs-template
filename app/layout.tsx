import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { AddWorkoutSheet } from "@/components/add-workout/add-workout-sheet";
import { ScheduleSheet } from "@/components/schedule/schedule-sheet";
import { SiteHeader } from "@/components/shell/site-header";
import { Toasts } from "@/components/shell/toasts";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: { default: "Pressplay", template: "%s · Pressplay" },
  description: "Plan YouTube workouts and see which ones you finished.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f0f4f6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${archivo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-5 pb-32 md:px-6 md:pt-8 md:pb-16">
          {children}
        </main>
        <AddWorkoutSheet />
        <ScheduleSheet />
        <Toasts />
      </body>
    </html>
  );
}
