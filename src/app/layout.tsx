import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Elite Athlete | Portfolio",
  description: "Official portfolio of a professional athlete.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground flex flex-col min-h-screen`}>
        <div className="w-full max-w-[1480px] mx-auto flex flex-col min-h-screen">
          <Topbar />
          <div className="flex flex-1 bg-background font-sans text-slate-900 gap-x-6">
            <Sidebar />
            <div className="flex-1 flex flex-col">
              <main className="flex-1 overflow-auto">
                {children}
              </main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}