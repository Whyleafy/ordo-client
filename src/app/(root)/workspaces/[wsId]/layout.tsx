"use client";

import type { JSX, ReactNode } from "react";

import { WorkspaceNav } from "@/features/navigation";

import classes from "./layout.module.scss";

export default function WorkspaceIdLayout({
  children,
}: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <div className={classes.wrapper}>
      <WorkspaceNav />
      <main className={classes.content}>{children}</main>
    </div>
  );
}
