import type { Metadata } from "next";

import "./globals.css";

import { ThemeProvider } from "@/providers/theme-provider";
import { CompareProvider } from "@/providers/compare-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CompareBar } from "@/components/compare/compare-bar";

export const metadata: Metadata = {
  title: {
    default: "EduStay",
    template: "%s | EduStay",
  },
  description:
    "Discover, compare and choose the right educational institute.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CompareProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar />

              <main className="flex-1">
                {children}
              </main>

              <Footer />
              <CompareBar />
            </div>
          </CompareProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}