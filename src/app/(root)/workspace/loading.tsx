import type { JSX } from "react";

import { WorkspaceCard } from "@/entities";

import classes from "./page.module.scss";

const WORKSPACE_SKELETON_COUNT = 2;

export default function WorkspaceLoading(): JSX.Element {
  return (
    <div className={classes.page}>
      {Array.from({ length: WORKSPACE_SKELETON_COUNT }).map((_, index) => (
        <WorkspaceCard key={index} isLoading />
      ))}
    </div>
  );
}
