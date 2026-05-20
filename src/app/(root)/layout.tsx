import type { JSX, ReactNode } from "react";
import { Header } from "@/widgets";
import { BreadcrumbsContentWrapper } from "@/shared/ui/breadcrumbs";

export default function MainLayout({
  children,
}: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <>
      <BreadcrumbsContentWrapper>{children}</BreadcrumbsContentWrapper>
    </>
  );
}
