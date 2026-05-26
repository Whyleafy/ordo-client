import { getWorkspaces, type WorkspaceDto } from "@/entities/workspace";
import { useSuspenseQuery } from "@tanstack/react-query";

export const useWorkspaces = () => {
  return useSuspenseQuery({
    queryKey: ["workspaces", 1],
    queryFn: getWorkspaces,
  });
};

export const useWorkspacesSecond = () => {
  return useSuspenseQuery({
    queryKey: ["workspaces", 2],
    queryFn: getWorkspaces,
  });
};
