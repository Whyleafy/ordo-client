"use client";

import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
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

function AppProviders({ children }: PropsWithChildren) {
  return (
    <>
      <MeBootstrap />
      <Toaster richColors position="top-right" />
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  );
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

  if (!persister) {
    return (
      <QueryClientProvider client={client}>
        <AppProviders>{children}</AppProviders>
      </QueryClientProvider>
    );
  }

  return (
    <PersistQueryClientProvider client={client} persistOptions={{ persister }}>
      <AppProviders>{children}</AppProviders>
    </PersistQueryClientProvider>
  );
}
