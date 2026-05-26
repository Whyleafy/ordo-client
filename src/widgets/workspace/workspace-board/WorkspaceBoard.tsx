"use client";

import clsx from "clsx";
import { WorkspaceCard } from "@/entities";
import { CreateWorkspaceModal, useWorkspaces } from "@/features/workspace";
import { Button, DashedCard } from "@/shared/ui";

import classes from "./WorkspaceBoard.module.scss";

export const WorkspaceBoard = () => {
  const { data } = useWorkspaces();

  const isEmpty = (data?.length ?? 0) === 0;
  const hasWorkspaces = (data?.length ?? 0) > 0;

  return (
    <div
      className={clsx(classes.workspace, {
        [classes.empty]: isEmpty,
      })}
    >
      {hasWorkspaces &&
        data?.map((workspace) => (
          <WorkspaceCard
            key={workspace.id}
            id={workspace.id}
            name={workspace.name}
            imageUrl={workspace.imageUrl}
            projects={workspace.projects}
          />
        ))}

      {isEmpty && (
        <DashedCard className={classes.card}>
          Вы пока не создали ни одной рабочей области,{" "}
          <Button variant="tertiary">Создайте!</Button>
        </DashedCard>
      )}
      <CreateWorkspaceModal />
    </div>
  );
};
