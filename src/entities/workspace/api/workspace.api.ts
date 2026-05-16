import { axiosWithAuth } from "@/shared/api/axios.interceptors";
import { WorkspaceDto } from "@/entities/workspace/model/workspace.types";

export const getWorkspaces = async (): Promise<WorkspaceDto[]> => {
  const response = await axiosWithAuth("/workspaces");

  return response.data;
};

export const getWorkspace = async (wsId: string): Promise<WorkspaceDto> => {
  const response = await axiosWithAuth(`/workspaces/${wsId}`);

  return response.data;
};
