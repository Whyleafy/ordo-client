import { getWorkspace } from "@/entities/workspace/api/workspace.api";

export const workspaceQueryOptions = (wsId: string) => ({
  queryKey: ["workspace", wsId] as const,
  queryFn: () => getWorkspace(wsId),
});
