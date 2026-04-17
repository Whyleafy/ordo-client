import type { JSX, ReactNode } from "react";
import { Header } from "@/widgets";

export default function MarketingLayout({
  children,
}: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
