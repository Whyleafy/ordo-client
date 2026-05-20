"use client";

import {
  createContext,
  Dispatch,
  PropsWithChildren,
  SetStateAction,
  useState,
} from "react";

export type SetBreadcrumbLabelOverrides = {
  overrides: string[];
  setOverrides: Dispatch<SetStateAction<string[]>>;
};

export const BreadcrumbContext = createContext<
  SetBreadcrumbLabelOverrides | undefined
>(undefined);

export default function BreadcrumbsContentWrapper({
  children,
}: PropsWithChildren) {
  const [customBreadcrumbs, setCustomBreadcrumbs] = useState<string[]>([]);

  return (
    <BreadcrumbContext.Provider
      value={{ overrides: customBreadcrumbs, setOverrides: setCustomBreadcrumbs }}
    >
      {children}
    </BreadcrumbContext.Provider>
  );
}
