import { axiosWithAuth } from "@/shared/api/axios.interceptors";
export const getCurrentUser = async () => {
  const response = await axiosWithAuth("/user/profile");

  return response.data;
};
