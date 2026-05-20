import type { PreviewProjectDTO } from "@/entities/project";

export interface WorkspaceDto {
  id: string;
  ownerId: string;
  name: string;
  imageUrl?: string;
  description?: string;
  createdAt: Date;
  projects: PreviewProjectDTO[];
}
