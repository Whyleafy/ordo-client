"use client";

import type { JSX, ReactNode } from "react";

import classes from "./layout.module.scss";
import { Sidebar } from "@/widgets";
import { ProjectsHeader } from "@/widgets/workspace/projects-header";

export default function WorkspaceIdLayout({
  children,
}: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <div className={classes.wrapper}>
      <Sidebar />
      <div className={classes.layout}>
        <ProjectsHeader />
        <main className={classes.content}>{children}</main>
      </div>
    </div>
  );
}
