import type { Metadata, Viewport } from "next";
import {
  Atkinson_Hyperlegible_Mono,
  Atkinson_Hyperlegible_Next,
  Grenze_Gotisch,
} from "next/font/google";
import { AppHeader } from "@/components/shell/app-header";
import { MainNav } from "@/components/shell/main-nav";
import { ShiftProvider } from "@/components/shift-provider";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-atkinson",
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

const atkinsonMono = Atkinson_Hyperlegible_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-atkinson-mono",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

const grenze = Grenze_Gotisch({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grenze",
});

export const metadata: Metadata = {
  title: {
    default: "Night Shift at the Monster Hospital",
    template: "%s | Night Shift",
  },
  description: "Run the ward until dawn. Nobody here is getting any deader.",
};

export const viewport: Viewport = {
  themeColor: "#0b2229",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${atkinson.variable} ${atkinsonMono.variable} ${grenze.variable} antialiased`}
    >
      <body className="min-h-dvh font-sans">
        <ShiftProvider>
          <AppHeader />
          <div className="mx-auto flex w-full max-w-6xl md:gap-6 md:px-6">
            <MainNav />
            <main className="min-w-0 flex-1 px-4 pt-5 pb-28 md:px-0 md:pt-8 md:pb-16">
              {children}
            </main>
          </div>
        </ShiftProvider>
      </body>
    </html>
  );
}
