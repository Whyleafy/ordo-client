import clsx from "clsx";
import Link from "next/link";
import { FC } from "react";

import type { PreviewProjectDTO } from "@/entities/project";
import { ProjectCard } from "@/entities/project";
import { routes } from "@/shared/lib/routes";
import { Button, DashedCard, Skeleton, Text } from "@/shared/ui";

import Overview from "../../../../../public/icons/overview.svg";
import Plus from "../../../../../public/icons/plus.svg";
import Settings from "../../../../../public/icons/settings.svg";

import classes from "./WorkspaceCard.module.scss";
import { CreateProjectModal } from "@/features";
import { RouteButton } from "./RouteButton";

type WorkspaceCardLoadingProps = {
  isLoading: true;
  className?: string;
};

type WorkspaceCardDataProps = {
  isLoading?: false;
  className?: string;
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  projects: PreviewProjectDTO[];
};

type WorkspaceCardProps = WorkspaceCardLoadingProps | WorkspaceCardDataProps;

const PROJECT_SKELETON_COUNT = 2;

export const WorkspaceCard: FC<WorkspaceCardProps> = (props) => {
  const { className, isLoading } = props;

  if (isLoading) {
    return (
      <div className={clsx(classes.card, className)}>
        <div className={classes.workspace}>
          <div className={classes.name}>
            <Skeleton
              className={classes.logo}
              width={40}
              height={40}
              borderRadius="8px"
            />
            <Skeleton
              className={classes.skeletonName}
              height={20}
              width={160}
            />
          </div>
          <Skeleton
            className={classes.skeletonButton}
            height={36}
            width={120}
          />
          <Skeleton
            className={classes.skeletonButton}
            height={36}
            width={120}
          />
        </div>

        <div className={classes.projects}>
          {Array.from({ length: PROJECT_SKELETON_COUNT }).map((_, index) => (
            <ProjectCard key={index} isLoading />
          ))}
          <Skeleton className={classes.skeletonAddProject} borderRadius="8px" />
        </div>
      </div>
    );
  }

  const { id, name, imageUrl, projects } = props;

  return (
    <div className={clsx(classes.card, className)}>
      <div className={classes.workspace}>
        <Link
          href={routes.workspaceOverview(id)}
          className={clsx(classes.name, classes.workspaceLink)}
        >
          {imageUrl && (
            <div className={classes.logoWrapper}>
              <img
                className={classes.logo}
                src={`${process.env.NEXT_PUBLIC_BASE_URL}${imageUrl}`}
                alt=""
              />
            </div>
          )}
          <Text variant="label-md">{name}</Text>
        </Link>
        <Button
          leadingIcon={<Overview width={20} height={20} />}
          className={classes.button}
          variant="neutral-text"
        >
          Статистика
        </Button>
        <Button
          leadingIcon={<Settings />}
          className={classes.button}
          variant="neutral-text"
        >
          Настройки
        </Button>
      </div>

      <div
        className={clsx(classes.projects, {
          [classes.empty]: projects.length === 0,
        })}
      >
        {projects.length > 0 ? (
          <>
            {projects.slice(0, 2).map((project) => (
              <ProjectCard
                boardsPreview={project.boardsPreview}
                key={project.id}
                workspaceId={id}
                memberCount={project.memberCount}
                taskCount={project.taskCount}
                completedTaskCount={project.completedTaskCount}
                color={project.color}
                isStarred={project.isStarred}
                id={project.id}
                name={project.name}
                memberAvatars={project.memberAvatars}
                description={project.description}
              />
            ))}

            <DashedCard className={classes.addProject}>
              <div>
                <Plus width={40} height={40} />
              </div>
              <CreateProjectModal
                wsId={id}
                buttonVariant="neutral-text"
                buttonTextVariant="body-sm"
              >
                Добавить новый проект
              </CreateProjectModal>
            </DashedCard>
          </>
        ) : (
          <DashedCard className={classes.emptyWorkspace}>
            Вы пока не создали ни одного проекта,{" "}
            <CreateProjectModal wsId={id}>создайте!</CreateProjectModal>
          </DashedCard>
        )}
      </div>
      {projects.length > 2 && (
        <div className={classes.seeAll}>
          <RouteButton wsId={id} />
        </div>
      )}
    </div>
  );
};
