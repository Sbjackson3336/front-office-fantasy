"use client";

import "./globals.css";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#121a25] text-white overflow-x-hidden">
        <Navbar />
        <div className="pt-16">{children}</div>
      </body>
    </html>
  );
}