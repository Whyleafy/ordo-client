import type { JSX, ReactNode } from "react";
import { WorkspaceHeader } from "@/widgets";
import classes from "./layout.module.scss";

export default function WorkspaceLayout({
  children,
}: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <div className={classes.wrapper}>
      <WorkspaceHeader />
      {children}
    </div>
  );
}
