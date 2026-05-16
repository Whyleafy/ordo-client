import { PreviewProjectDTO } from "@/entities/project/model/project.types";

export interface WorkspaceDto {
  id: string;
  ownerId: string;
  name: string;
  imageUrl?: string;
  description?: string;
  createdAt: Date;
  projects: PreviewProjectDTO[];
}
