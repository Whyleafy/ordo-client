import { getWorkspaces } from "@/entities/workspace/api/workspace.api";
import { useQuery } from "@tanstack/react-query";
import { WorkspaceDto } from "@/entities/workspace/model/workspace.types";

export const useWorkspaces = () => {
  return useQuery<WorkspaceDto[]>({
    queryKey: ["workspaces"],
    queryFn: getWorkspaces,
  });
};
