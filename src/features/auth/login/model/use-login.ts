import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { saveTokenStorage } from "@/shared/lib/auth-token.service";
import { login } from "../api/login.api";

export const useLogin = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      saveTokenStorage(data.accessToken);
      toast.success("Вы успешно вошли в аккаунт!");
      router.push("/workspace");
    },
    onError: (Error) => {
      toast.error("Упс! Ошибка входа:(Попробуйте позже");
    },
  });
};
