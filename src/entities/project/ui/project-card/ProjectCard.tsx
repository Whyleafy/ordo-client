import clsx from "clsx";
import Link from "next/link";
import type { MouseEvent } from "react";

import type { PreviewProjectDTO } from "@/entities/project";
import { getProjectBoardHref } from "@/shared/lib/boards";
import { Button, Skeleton, Text } from "@/shared/ui";

import Ellipsis from "../../../../../public/icons/ellipsis.svg";
import Favourite from "../../../../../public/icons/favourite.svg";
import TaskIcon from "../../../../../public/icons/task-icon.svg";

import classes from "./ProjectCard.module.scss";

type ProjectCardLoadingProps = {
  isLoading: true;
  className?: string;
};

type ProjectCardDataProps = PreviewProjectDTO & {
  isLoading?: false;
  className?: string;
  workspaceId?: string;
};

type ProjectCardProps = ProjectCardLoadingProps | ProjectCardDataProps;

const stopCardNavigation = (event: MouseEvent) => {
  event.preventDefault();
  event.stopPropagation();
};

export const ProjectCard = (props: ProjectCardProps) => {
  const { className, isLoading } = props;

  if (isLoading) {
    return (
      <div className={clsx(classes.project, classes.loading, className)}>
        <Skeleton
          className={classes.headerSkeleton}
          borderRadius="8px 8px 0 0"
        />
        <div className={classes.content}>
          <Skeleton className={classes.skeletonTitle} height={24} />
          <div className={classes.description}>
            <Skeleton className={classes.skeletonNote} height={16} />
            <Skeleton
              className={classes.avatar}
              width={30}
              height={30}
              borderRadius="50%"
            />
          </div>
          <Skeleton className={classes.skeletonTasks} height={16} width={120} />
        </div>
      </div>
    );
  }

  const {
    id,
    name,
    description,
    completedTaskCount,
    taskCount,
    memberAvatars,
    color,
    workspaceId,
    boardsPreview,
  } = props;

  const cardBody = (
    <>
      <div
        className={clsx(classes.header, {
          [classes[color.toLowerCase()]]: true,
        })}
      >
        <div className={classes.icons}>
          <Button
            type="button"
            className={classes.button}
            variant="neutral-text"
            onClick={stopCardNavigation}
          >
            <Favourite />
          </Button>
          <Button
            type="button"
            className={classes.button}
            variant="neutral-text"
            onClick={stopCardNavigation}
          >
            <Ellipsis />
          </Button>
        </div>
      </div>
      <div className={classes.content}>
        <Text className={classes.title} variant="title-md">
          {name}
        </Text>
        <div className={classes.description}>
          <Text className={classes.note} variant="body-xs">
            {description?.substring(0, 50).replace(/,$/, "").trimEnd()}...
          </Text>
          <div>
            {memberAvatars?.map((avatar, index) => (
              <img
                className={classes.avatar}
                key={index}
                width={30}
                height={30}
                src={`${process.env.NEXT_PUBLIC_BASE_URL}${avatar}`}
                alt=""
              />
            ))}
          </div>
        </div>
        <div className={classes.tasks}>
          <TaskIcon />
          <Text className={classes.counter} variant="body-xs">
            Задачи:{" "}
          </Text>
          <Text className={classes.counter} variant="body-xs">
            {taskCount}/{completedTaskCount}
          </Text>
        </div>
      </div>
    </>
  );

  if (workspaceId) {
    return (
      <Link
        href={getProjectBoardHref(workspaceId, id, boardsPreview ?? [])}
        className={clsx(classes.project, classes.projectLink, className)}
      >
        {cardBody}
      </Link>
    );
  }

  return <div className={clsx(classes.project, className)}>{cardBody}</div>;
};
