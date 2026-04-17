import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { register } from "@/features/auth/register/api/register.api";
import { saveTokenStorage } from "@/shared/lib/auth-token.service";

export const useRegister = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      saveTokenStorage(data.accessToken);
      router.push("/");
    },
  });
};
