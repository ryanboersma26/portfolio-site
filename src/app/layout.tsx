import type { Metadata } from "next";
import { Geist_Mono, Cabin } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cabin = Cabin({
  variable: "--font-cabin",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ryan Boersma",
  description:
    "Portfolio of Ryan Boersma — Business Analyst with a background in Engineering Science, Economics, and Data Science.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} ${cabin.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col md:flex">
        <TopNav />
        <div className="flex flex-1">
          <Sidebar />
          {children}
        </div>
      </body>
    </html>
  );
}
