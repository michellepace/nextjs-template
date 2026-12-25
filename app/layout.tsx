import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppPreferences } from "./_components/app-preferences";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Workout tracker",
  description: "Pick a workout, put it in your week, tick it off.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The saved theme is set on <html> before React hydrates
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <AppPreferences>{children}</AppPreferences>
      </body>
    </html>
  );
}
