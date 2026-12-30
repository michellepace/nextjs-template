import type { Metadata, Viewport } from "next";
import { TikTok_Sans } from "next/font/google";
import { AppNavigation } from "@/components/app-navigation";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const tiktokSans = TikTok_Sans({
  variable: "--font-tiktok-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  title: { default: "Workout Tracker", template: "%s | Workout Tracker" },
  description: "Schedule YouTube workouts",
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${tiktokSans.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-base text-foreground tall:h-dvh">
        <AppNavigation />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
