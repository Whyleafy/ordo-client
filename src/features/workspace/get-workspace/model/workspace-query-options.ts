import { getWorkspace } from "@/entities/workspace";

export const workspaceQueryOptions = (wsId: string) => ({
  queryKey: ["workspace", wsId] as const,
  queryFn: () => getWorkspace(wsId),
});
