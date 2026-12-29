import type { Metadata } from "next";
import { TikTok_Sans } from "next/font/google";
import "./globals.css";

const tiktokSans = TikTok_Sans({
  variable: "--font-tiktok-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  title: "Workout Tracker",
  description: "Schedule YouTube workouts",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${tiktokSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-base text-foreground">
        {children}
      </body>
    </html>
  );
}
