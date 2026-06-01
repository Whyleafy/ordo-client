import { routes } from "./routes";

export type BoardPreview = {
  id: string;
  isDefault: boolean;
};

export function getDefaultBoardId(
  boards: BoardPreview[],
): string | undefined {
  return boards.find((board) => board.isDefault)?.id ?? boards[0]?.id;
}

export function getProjectBoardHref(
  workspaceId: string,
  projectId: string,
  boardsPreview: BoardPreview[] = [],
): string {
  const defaultBoardId = getDefaultBoardId(boardsPreview);

  if (defaultBoardId) {
    return routes.projectBoard(workspaceId, projectId, defaultBoardId);
  }

  return routes.projectBoards(workspaceId, projectId);
}
