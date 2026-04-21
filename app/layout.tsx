import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cairo, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { NavProgress } from "@/components/nav-progress";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "mohab bot",
  description: "automation life",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={cn(cairo.variable, inter.variable, geistMono.variable)}>
      <body>
        <NavProgress />
        <TooltipProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </TooltipProvider>
        <Toaster position="bottom-center" richColors />
      </body>
    </html>
  );
}
