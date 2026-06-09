import { PreviewProjectDTO } from "@/entities/project";
import { axiosWithAuth } from "@/shared/api/axios.interceptors";
import { CreateProjectData } from "../model/create-project.schema";

export const createProject = async (
  wsId: string,
  data: CreateProjectData
): Promise<PreviewProjectDTO> => {
  const response = await axiosWithAuth.post<PreviewProjectDTO>(
    `/workspaces/${wsId}/projects`,
    data
  );

  return response.data;
};
