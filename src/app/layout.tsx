import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import Image from "next/image";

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
      <body className={`${inter.variable} font-sans antialiased text-foreground flex flex-col min-h-screen relative`}>
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/bg.png"
            alt="Hero Background"
            fill
            priority
            className=" object-center opacity-60"
          />
        </div>
        <div className="w-full max-w-[1440px] px-6 mx-auto flex flex-col min-h-screen">
          <Topbar />
          <div className="flex flex-1 font-sans text-slate-900 gap-x-6">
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