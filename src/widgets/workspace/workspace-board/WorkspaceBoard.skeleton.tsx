import { WorkspaceCard } from "@/entities";
import classes from "./WorkspaceBoard.skeleton.module.scss";

export const WorkspaceBoardSkeleton = () => {
  return (
    <div className={classes.skeleton}>
      <WorkspaceCard isLoading />
      <WorkspaceCard isLoading />
    </div>
  );
};
