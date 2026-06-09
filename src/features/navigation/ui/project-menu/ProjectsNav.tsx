"use client";

import clsx from "clsx";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

import { useWorkspaces } from "@/features/workspace";
import { getProjectBoardHref } from "@/shared/lib/boards";
import { routes } from "@/shared/lib/routes";
import { SidebarCollapse, Text } from "@/shared/ui";

import Overview from "../../../../../public/icons/overview.svg";
import OverviewFilled from "../../../../../public/icons/overview-filled.svg";

import { NestedProjectMenu } from "../nested-project-menu";

import classes from "./ProjectsNav.module.scss";
import { useState } from "react";

type ProjectsNavProps = {
  className?: string;
  isSidebarOpen: boolean;
};

export const ProjectsNav = ({ className, isSidebarOpen }: ProjectsNavProps) => {
  const { wsId, projectId } = useParams<{
    wsId: string;
    projectId?: string;
  }>();
  const [open, setIsOpen] = useState<boolean>(false);

  const pathname = usePathname();

  const { data: workspaces, isLoading } = useWorkspaces();

  const workspace = workspaces?.find((ws) => String(ws.id) === String(wsId));

  const projects = workspace?.projects ?? [];

  const overviewHref = routes.workspaceOverview(wsId);

  const mappedProjects = projects.map((project) => {
    const href = getProjectBoardHref(
      wsId,
      project.id,
      project.boardsPreview ?? []
    );

    return {
      id: String(project.id),
      name: project.name,
      href,
      isActive:
        projectId === String(project.id) ||
        pathname.startsWith(`/workspaces/${wsId}/projects/${project.id}`),
    };
  });

  const isOverviewActive = pathname === overviewHref;

  return (
    <div className={clsx(classes.wrapper, className)}>
      <Link
        href={overviewHref}
        className={clsx(classes.overview, {
          [classes.active]: isOverviewActive,
        })}
      >
        <div
          className={clsx(classes.iconWrapper, {
            [classes.activeIcon]: isOverviewActive,
          })}
        >
          {isOverviewActive ? (
            <OverviewFilled />
          ) : (
            <Overview width={16} height={16} />
          )}
        </div>

        <SidebarCollapse collapsed={!isSidebarOpen}>
          <Text variant="body-md">Статистика</Text>
        </SidebarCollapse>
      </Link>

      <NestedProjectMenu
        isSidebarOpen={isSidebarOpen}
        isOpen={open}
        wsId={wsId}
        onToggle={() => setIsOpen((prev) => !prev)}
        isLoading={isLoading && !workspace}
        projects={mappedProjects}
      />
    </div>
  );
};
