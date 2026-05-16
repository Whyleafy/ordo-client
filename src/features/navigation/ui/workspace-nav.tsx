"use client";

import clsx from "clsx";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

import { useWorkspace } from "@/features/workspace/get-workspace/model/useWorkspace";
import { routes } from "@/shared/lib/routes";
import { Skeleton, Text } from "@/shared/ui";

import classes from "./workspace-nav.module.scss";

const NAV_SKELETON_COUNT = 4;

type WorkspaceNavProps = {
  className?: string;
};

export const WorkspaceNav = ({ className }: WorkspaceNavProps) => {
  const { wsId, projectId } = useParams<{
    wsId: string;
    projectId?: string;
  }>();
  const pathname = usePathname();
  const { data: workspace, isLoading } = useWorkspace(wsId);

  const overviewHref = routes.workspaceOverview(wsId);
  const isOverviewActive = pathname === overviewHref;
  const projects = workspace?.projects ?? [];

  return (
    <nav className={clsx(classes.nav, className)}>
      <Text className={classes.title} variant="body-xs">
        {workspace?.name ?? "Workspace"}
      </Text>

      {isLoading &&
        Array.from({ length: NAV_SKELETON_COUNT }).map((_, index) => (
          <Skeleton
            key={index}
            className={classes.skeleton}
            height={32}
            borderRadius="8px"
          />
        ))}

      {!isLoading && workspace && (
        <>
          <Link
            href={overviewHref}
            className={clsx(classes.item, {
              [classes.active]: isOverviewActive,
            })}
          >
            <Text
              variant={isOverviewActive ? "label-md" : "body-sm"}
              style={{ color: "inherit" }}
            >
              Overview
            </Text>
          </Link>

          {projects.map((project) => {
            const href = routes.projectBoards(wsId, project.id);
            const isActive = projectId === project.id || pathname === href;

            return (
              <Link
                key={project.id}
                href={href}
                className={clsx(classes.item, {
                  [classes.active]: isActive,
                })}
              >
                <Text
                  variant={isActive ? "label-md" : "body-sm"}
                  style={{ color: "inherit" }}
                >
                  {project.name}
                </Text>
              </Link>
            );
          })}
        </>
      )}
    </nav>
  );
};
