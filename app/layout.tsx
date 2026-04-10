import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Credits } from "@/components/Credits";
import { PomodoroTimer } from "@/components/PomodoroTimer";
import { NoiseProvider } from "@/lib/noiseContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GlenVault | Your CAIE Past Paper Gateway",
  description: "Access IGCSE, O Level, AS, and A2 Level past papers with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <NoiseProvider>
            {children}
            <PomodoroTimer />
            <ThemeSwitcher />
            <Credits />
          </NoiseProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
