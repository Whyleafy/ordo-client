"use client";

import { useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { getBoardsPreviewFromCache, useProjectBoards } from "@/entities/board";
import { getDefaultBoardId } from "@/shared/lib/boards";
import { routes } from "@/shared/lib/routes";

export const BoardsRedirect = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { wsId, projectId } = useParams<{
    wsId: string;
    projectId: string;
  }>();
  const hasRedirected = useRef(false);

  const cachedDefaultBoardId = getDefaultBoardId(
    getBoardsPreviewFromCache(queryClient, wsId, projectId),
  );

  const { data: boards, isPending, isError } = useProjectBoards(
    wsId,
    projectId,
  );

  const defaultBoardId =
    getDefaultBoardId(boards ?? []) ?? cachedDefaultBoardId;

  useEffect(() => {
    if (hasRedirected.current || isError || !defaultBoardId) {
      return;
    }

    if (isPending && !cachedDefaultBoardId) {
      return;
    }

    hasRedirected.current = true;
    router.replace(routes.projectBoard(wsId, projectId, defaultBoardId));
  }, [
    cachedDefaultBoardId,
    defaultBoardId,
    isError,
    isPending,
    projectId,
    router,
    wsId,
  ]);

  return null;
};
