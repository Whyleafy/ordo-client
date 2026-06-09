import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createProject } from "../api/create-project.api";
import { CreateProjectData } from "./create-project.schema";

type UseCreateProjectOptions = {
  onSuccess?: () => void;
};

export const useCreateProject = (options?: UseCreateProjectOptions) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ wsId, data }: { wsId: string; data: CreateProjectData }) =>
      createProject(wsId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workspaces"] });
      toast.success("Проект создан");
      options?.onSuccess?.();
    },
    onError: () => {
      toast.error("Не удалось создать проект");
    },
  });
};
