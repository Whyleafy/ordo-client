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
}

export enum Colors {
  BLUE = "BLUE",
  RED = "RED",
  TEAL = "TEAL",
  YELLOW = "YELLOW",
  GREEN = "GREEN",
}
