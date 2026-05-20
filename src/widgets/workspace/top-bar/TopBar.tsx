"use client";

import React from "react";

import { Breadcrumbs, useBreadcrumbItems } from "@/shared/ui/breadcrumbs";

import classes from "./TopBar.module.scss";

interface Props {
  className?: string;
}

export const TopBar: React.FC<Props> = ({ className }) => {
  const items = useBreadcrumbItems();

  return (
    <div className={classes.topBar}>
      <Breadcrumbs items={items} className={className} />
    </div>
  );
};
