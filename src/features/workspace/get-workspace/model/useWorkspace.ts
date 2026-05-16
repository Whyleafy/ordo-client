import { useQuery, useQueryClient } from "@tanstack/react-query";

import { WorkspaceDto } from "@/entities/workspace/model/workspace.types";

import { workspaceQueryOptions } from "./workspace-query-options";

export const useWorkspace = (wsId: string) => {
  const queryClient = useQueryClient();

  return useQuery({
    ...workspaceQueryOptions(wsId),
    enabled: Boolean(wsId),
    placeholderData: () => {
      const list = queryClient.getQueryData<WorkspaceDto[]>(["workspaces"]);

      return list?.find((workspace) => workspace.id === wsId);
    },
    select: (workspace) => {
      const projectsFromList = queryClient
        .getQueryData<WorkspaceDto[]>(["workspaces"])
        ?.find((item) => item.id === wsId)?.projects;

      return {
        ...workspace,
        projects: workspace.projects ?? projectsFromList ?? [],
      };
    },
  });
};
