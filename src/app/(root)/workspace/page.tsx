import type { JSX } from "react";

import { WorkspaceBoard } from "@/widgets/workspace/workspace-board";

import classes from "./page.module.scss";

export default function WorkspacePage(): JSX.Element {
  return (
    <div className={classes.page}>
      <WorkspaceBoard />
    </div>
  );
}
