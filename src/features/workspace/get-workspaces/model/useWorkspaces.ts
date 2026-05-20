import { getWorkspaces, type WorkspaceDto } from "@/entities/workspace";
import { useQuery } from "@tanstack/react-query";

export const useWorkspaces = () => {
  return useQuery<WorkspaceDto[]>({
    queryKey: ["workspaces"],
    queryFn: getWorkspaces,
  });
};
