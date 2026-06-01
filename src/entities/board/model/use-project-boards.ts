import { useQuery, useQueryClient } from "@tanstack/react-query";

import type { WorkspaceDto } from "@/entities/workspace";
import { WORKSPACES_QUERY_KEY } from "@/entities/workspace";

import { getBoards } from "../api/board.api";
import type { BoardsDTO } from "./board.type";

export function getBoardsPreviewFromCache(
  queryClient: ReturnType<typeof useQueryClient>,
  wsId: string,
  projectId: string,
) {
  const workspaces =
    queryClient.getQueryData<WorkspaceDto[]>(WORKSPACES_QUERY_KEY) ?? [];

  return (
    workspaces
      .find((workspace) => String(workspace.id) === String(wsId))
      ?.projects.find((project) => String(project.id) === String(projectId))
      ?.boardsPreview ?? []
  );
}

export const useProjectBoards = (wsId: string, projectId: string) => {
  const queryClient = useQueryClient();
  const boardsPreview = getBoardsPreviewFromCache(
    queryClient,
    wsId,
    projectId,
  );
  const hasPreview = boardsPreview.length > 0;

  return useQuery<BoardsDTO[]>({
    queryKey: ["boards", wsId, projectId],
    queryFn: () => getBoards(wsId, projectId),
    enabled: Boolean(wsId && projectId),
    placeholderData: hasPreview ? boardsPreview : undefined,
    staleTime: hasPreview ? 5 * 60 * 1000 : 30 * 1000,
    refetchOnMount: hasPreview ? false : true,
  });
};
