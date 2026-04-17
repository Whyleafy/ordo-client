import { getCurrentUser } from "@/entities/user/api/user.api";

export const meQueryOptions = {
  queryKey: ["me"] as const,
  queryFn: getCurrentUser,
  staleTime: Infinity,
  gcTime: 1000 * 60 * 60 * 24,
  retry: false,
  refetchOnWindowFocus: false,
};
