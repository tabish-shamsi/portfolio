import "./globals.css";

import type { Metadata } from "next";
import { ReactNode } from "react";
import { Montserrat } from "next/font/google";

export const metadata: Metadata = {
  title: "Tabish Ali Shamsi",
  description: "A portfolion website to showcase my skills and interests",
};

const montserrat = Montserrat({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}
