import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { saveTokenStorage } from "@/shared/lib/auth-token.service";
import { login } from "../api/login.api";

export const useLogin = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      saveTokenStorage(data.accessToken);
      router.push("/workspace");
    },
  });
};
