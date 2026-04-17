import { axiosClassic } from "@/shared/api/axios.interceptors";

// TODO: add types

export const register = async (dto: any) => {
  const response = await axiosClassic.post("api/auth/register", dto);

  return response.data;
};
