"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { createWorkspace } from "../api/create-workspace.api";

type UseCreateWorkspaceOptions = {
  onSuccess?: () => void;
};

export const useCreateWorkspace = (options?: UseCreateWorkspaceOptions) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createWorkspace,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workspaces"] });
      toast.success("Рабочая область создана");
      options?.onSuccess?.();
    },
    onError: () => {
      toast.error("Не удалось создать рабочую область");
    },
  });
};
