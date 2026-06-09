"use client";

import clsx from "clsx";
import { WorkspaceCard } from "@/entities";
import { CreateWorkspaceModal, useWorkspaces } from "@/features/workspace";
import { Button, DashedCard } from "@/shared/ui";
import Plus from "../../../../public/icons/plus.svg";

import classes from "./WorkspaceBoard.module.scss";

const WORKSPACE_SKELETON_COUNT = 2;

export const WorkspaceBoard = () => {
  const { data, isLoading } = useWorkspaces();

  const isEmpty = (data?.length ?? 0) === 0;
  const hasWorkspaces = (data?.length ?? 0) > 0;

  return (
    <div
      className={clsx(classes.workspace, {
        [classes.empty]: !isLoading && isEmpty,
      })}
    >
      {isLoading &&
        Array.from({ length: WORKSPACE_SKELETON_COUNT }).map((_, index) => (
          <WorkspaceCard key={index} isLoading />
        ))}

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

      {!isLoading && isEmpty && (
        <DashedCard className={classes.card}>
          Вы пока не создали ни одной рабочей области,{" "}
          <Button variant="tertiary">Создайте!</Button>
        </DashedCard>
      )}
      <CreateWorkspaceModal leadingIcon={<Plus width={20} height={20} />}>
        Добавить рабочую область
      </CreateWorkspaceModal>
    </div>
  );
};
