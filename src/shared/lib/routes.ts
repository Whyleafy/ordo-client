export const routes = {
  workspaceList: "/workspace",
  workspaceOverview: (workspaceId: string) =>
    `/workspaces/${workspaceId}/overview`,
  projectBoards: (workspaceId: string, projectId: string) =>
    `/workspaces/${workspaceId}/projects/${projectId}/boards`,
} as const;
