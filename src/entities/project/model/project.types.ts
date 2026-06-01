export interface BoardPreviewDTO {
  id: string;
  name: string;
  isDefault: boolean;
}

export interface PreviewProjectDTO {
  id: string;
  name: string;
  description?: string;
  color: Colors;
  memberCount: number;
  taskCount: number;
  completedTaskCount: number;
  isStarred: boolean;
  memberAvatars: string[];
  boardsPreview: BoardPreviewDTO[];
}

export enum Colors {
  BLUE = "BLUE",
  RED = "RED",
  TEAL = "TEAL",
  YELLOW = "YELLOW",
  GREEN = "GREEN",
}
