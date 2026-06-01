import { axiosWithAuth } from "@/shared/api/axios.interceptors";
import { BoardsDTO } from "../model";

export const getBoards = async (wsId: string, projectId: string) => {
  const response = await axiosWithAuth(
    `workspaces/${wsId}/projects/${projectId}/boards`
  );
  return response.data;
};
