import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { type JSX, type ReactNode } from "react";

import { getWorkspaces, WORKSPACES_QUERY_KEY } from "@/entities/workspace";

import classes from "./layout.module.scss";
import { Sidebar } from "@/widgets";
import { ProjectsHeader, WorkspaceShell } from "@/widgets/workspace";

export default async function WorkspaceIdLayout({
  children,
}: Readonly<{ children: ReactNode }>): Promise<JSX.Element> {
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: WORKSPACES_QUERY_KEY,
      queryFn: getWorkspaces,
    });
  } catch {
    // client refetch when cookies are not available on server
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className={classes.wrapper}>
        <Sidebar />
        <div className={classes.layout}>
          <ProjectsHeader />
          <WorkspaceShell>{children}</WorkspaceShell>
        </div>
      </div>
    </HydrationBoundary>
  );
}
