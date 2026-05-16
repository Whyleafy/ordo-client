/* eslint-disable react/function-component-definition */
import { Inter, Manrope } from "next/font/google";

import type { Metadata } from "next";
import type { JSX, ReactNode } from "react";
import "@/shared/styles/index";
import { Providers } from "./providers/providers";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Ordo Planner",
  description: "Ultimative web app to help you stay productive!",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <html className={inter.className} lang="ru">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
