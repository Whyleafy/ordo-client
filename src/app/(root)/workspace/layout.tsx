import type { JSX, ReactNode } from "react";
import { WorkspaceHeader } from "@/widgets";
import classes from "./layout.module.scss";

import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from "@tanstack/react-query";
import { getWorkspaces } from "@/entities/workspace/api/workspace.api";

export default async function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}): Promise<JSX.Element> {
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ["workspaces"],
      queryFn: getWorkspaces,
    });
  } catch {}

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className={classes.wrapper}>
        <WorkspaceHeader />
        {children}
      </div>
    </HydrationBoundary>
  );
}
