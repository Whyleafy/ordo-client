"use client";

import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { QueryClient, useQuery } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { useEffect, useMemo, useState } from "react";

import type { PropsWithChildren } from "react";

import { meQueryOptions } from "@/features/auth/session/model/me-query-options";
import { Toaster } from "sonner";

function MeBootstrap() {
  useQuery(meQueryOptions);
  return null;
}

export function Providers({ children }: PropsWithChildren) {
  const [mounted, setMounted] = useState(false);

  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            gcTime: 1000 * 60 * 60 * 24,
            retry: false,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const persister = useMemo(() => {
    if (!mounted) return null;
    return createSyncStoragePersister({
      storage: window.localStorage,
    });
  }, [mounted]);

  if (!persister) return null;

  return (
    <PersistQueryClientProvider client={client} persistOptions={{ persister }}>
      <MeBootstrap />
      <Toaster richColors={true} position="top-right" />
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </PersistQueryClientProvider>
  );
}
