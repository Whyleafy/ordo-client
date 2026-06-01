"use client";

import { useParams, usePathname } from "next/navigation";
import { useContext, useMemo } from "react";

import { useWorkspace } from "@/features/workspace";
import { routes } from "@/shared/lib/routes";

import { BreadcrumbContext } from "./BreadcrumbsContentWrapper";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

const SEGMENT_LABELS = {
  overview: "Статистика",
  projects: "Проекты",
  boards: "Задачи",
} as const;

export function useBreadcrumbItems(): BreadcrumbItem[] {
  const pathname = usePathname();
  const { wsId, projectId, boardId } = useParams<{
    wsId?: string;
    projectId?: string;
    boardId?: string;
  }>();
  const breadcrumbContext = useContext(BreadcrumbContext);
  const labelOverrides = breadcrumbContext?.overrides ?? [];

  const { data: workspace } = useWorkspace(wsId ?? "");

  return useMemo(() => {
    if (!wsId || !workspace) {
      return [];
    }

    const items: BreadcrumbItem[] = [];

    if (pathname.includes("/projects/") && projectId) {
      const project = workspace.projects.find(
        (item) => String(item.id) === String(projectId),
      );

      items.push({
        label: workspace.name,
        href: routes.workspaceOverview(wsId),
      });
      items.push({
        label: SEGMENT_LABELS.projects,
        href: routes.workspaceOverview(wsId),
      });
      const isBoardsPage = pathname.includes("/boards");
      const boardsPreview = project?.boardsPreview ?? [];
      const activeBoard = boardId
        ? boardsPreview.find((board) => String(board.id) === String(boardId))
        : undefined;

      items.push({
        label: project?.name ?? projectId,
        href: undefined,
      });

      if (isBoardsPage) {
        items.push({
          label: activeBoard?.name ?? SEGMENT_LABELS.boards,
        });
      }

      return applyLabelOverrides(items, labelOverrides);
    }

    if (pathname.includes("/overview")) {
      items.push({
        label: workspace.name,
        href: routes.workspaceList,
      });
      items.push({ label: SEGMENT_LABELS.overview });

      return applyLabelOverrides(items, labelOverrides);
    }

    items.push({
      label: workspace.name,
      href: routes.workspaceOverview(wsId),
    });

    return applyLabelOverrides(items, labelOverrides);
  }, [boardId, pathname, wsId, projectId, workspace, labelOverrides]);
}

function applyLabelOverrides(
  items: BreadcrumbItem[],
  overrides: string[],
): BreadcrumbItem[] {
  return items.map((item, index) => ({
    ...item,
    label: overrides[index] ?? item.label,
  }));
}
