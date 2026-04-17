import { axiosClassic } from "@/shared/api/axios.interceptors";
import { saveTokenStorage } from "@/shared/lib/auth-token.service";

export async function getNewTokens() {
  const response = await axiosClassic.post("/api/auth/login/access-token");

  if (response.data.accessToken) saveTokenStorage(response.data.accessToken);

  return response;
}
