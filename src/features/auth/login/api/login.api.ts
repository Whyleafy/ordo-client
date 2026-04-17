import { axiosClassic } from "@/shared/api/axios.interceptors";

// TODO: add types

export const login = async (dto: any) => {
  const response = await axiosClassic.post("api/auth/login", dto);

  return response.data;
};
