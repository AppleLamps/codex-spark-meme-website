import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "MemeForge Studio",
  description: "Customer-ready meme maker for fast templates, edits, and exports in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${manrope.variable} ${bebas.variable} bg-bg text-fg antialiased`}>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(() => {
            try {
              const saved = window.localStorage.getItem("memeforge-theme");
              const theme =
                saved === "dark" || saved === "light"
                  ? saved
                  : window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light";
              document.documentElement.dataset.theme = theme;
            } catch {
              document.documentElement.dataset.theme = "dark";
            }
          })();`}
        </Script>
        <div className="grain fixed inset-0 -z-10" aria-hidden />
        <div className="bg-glow pointer-events-none fixed inset-0 -z-20" aria-hidden />
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
