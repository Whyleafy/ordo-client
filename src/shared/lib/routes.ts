export const routes = {
  workspaceList: "/workspace",
  workspaceOverview: (workspaceId: string) =>
    `/workspaces/${workspaceId}/overview`,
  projectBoards: (workspaceId: string, projectId: string) =>
    `/workspaces/${workspaceId}/projects/${projectId}/boards`,
  projectBoard: (
    workspaceId: string,
    projectId: string,
    boardId: string,
  ) =>
    `/workspaces/${workspaceId}/projects/${projectId}/boards/${boardId}`,
} as const;
