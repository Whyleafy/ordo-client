"use client";

import { PropsWithChildren, useContext, useEffect } from "react";
import { BreadcrumbContext } from "./BreadcrumbsContentWrapper";

export default function CustomBreadcrumbs({
  children,
  labelOverrides,
}: PropsWithChildren & {
  labelOverrides: string[];
}) {
  const breadcrumbContext = useContext(BreadcrumbContext);

  useEffect(() => {
    breadcrumbContext?.setOverrides(labelOverrides);

    return () => {
      breadcrumbContext?.setOverrides([]);
    };
  }, [labelOverrides, breadcrumbContext]);

  return children;
}
