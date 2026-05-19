"use client";

import type { JSX, ReactNode } from "react";

import classes from "./layout.module.scss";
import { Sidebar } from "@/widgets";

export default function WorkspaceIdLayout({
  children,
}: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <div className={classes.wrapper}>
      <Sidebar />
      <main className={classes.content}>{children}</main>
    </div>
  );
}
