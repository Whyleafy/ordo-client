import { type JSX, type ReactNode } from "react";

import classes from "./layout.module.scss";
import { Sidebar, TopBar } from "@/widgets";
import { ProjectsHeader } from "@/widgets/workspace";

export default function WorkspaceIdLayout({
  children,
}: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <div className={classes.wrapper}>
      <Sidebar />
      <div className={classes.layout}>
        <ProjectsHeader />
        <TopBar />
        <main className={classes.content}>{children}</main>
      </div>
    </div>
  );
}
