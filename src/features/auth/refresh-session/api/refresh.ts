import { axiosClassic } from "@/shared/api/axios.interceptors";
import { EnumTokens, saveTokenStorage } from "@/shared/lib/auth-token.service";

export async function getNewTokens() {
  const response = await axiosClassic.post("/auth/login/access-token");

  if (response.data.accessToken) saveTokenStorage(response.data.accessToken);

  return response;
}

export async function getProxyTokens(refreshToken: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/auth/login/access-token`,
    {
      method: "POST",
      headers: {
        Cookie: `${EnumTokens.REFRESH_TOKEN}=${refreshToken}`,
      },
    }
  );

  if (!res.ok) throw new Error();

  return res.json();
}
