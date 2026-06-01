import {
  getWorkspaces,
  WORKSPACES_QUERY_KEY,
  type WorkspaceDto,
} from "@/entities/workspace";
import { useQuery } from "@tanstack/react-query";

export const useWorkspaces = () => {
  return useQuery<WorkspaceDto[]>({
    queryKey: WORKSPACES_QUERY_KEY,
    queryFn: getWorkspaces,
  });
};
