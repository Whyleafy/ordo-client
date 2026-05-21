import { axiosWithAuth } from "@/shared/api/axios.interceptors";

import type { CreateWorkspaceData } from "../model/create-workspace.schema";
import type { WorkspaceDto } from "@/entities/workspace";

export const createWorkspace = async (
  data: CreateWorkspaceData,
): Promise<WorkspaceDto> => {
  const formData = new FormData();

  formData.append("image", data.file);
  formData.append("name", data.name);

  if (data.description) {
    formData.append("description", data.description);
  }

  const response = await axiosWithAuth.post<WorkspaceDto>(
    "/workspaces",
    formData,
  );

  return response.data;
};
