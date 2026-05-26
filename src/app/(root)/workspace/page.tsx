import { Suspense, type JSX } from "react";

import { WorkspaceBoard } from "@/widgets/workspace";

import classes from "./page.module.scss";
import { WorkspaceCard } from "@/entities";
import { WorkspaceBoardSkeleton } from "@/widgets/workspace/workspace-board/WorkspaceBoard.skeleton";

export default function WorkspacePage(): JSX.Element {
  return (
    <div className={classes.page}>
      <Suspense fallback={<WorkspaceBoardSkeleton />}>
        <WorkspaceBoard />
      </Suspense>
    </div>
  );
}
