import { useQuery } from "@tanstack/react-query";
import { getBoards } from "../api/board.api";

export const useBoards = (wsId: string, projectId: string) => {
  return useQuery({
    queryKey: ["boards", wsId, projectId],
    queryFn: () => getBoards(wsId!, projectId!),
    enabled: !!wsId && !!projectId,
  });
};
