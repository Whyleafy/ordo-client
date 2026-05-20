import type { JSX } from "react";
import Link from "next/link";

import { routes } from "@/shared/lib/routes";
import { Text } from "@/shared/ui";

type WorkspaceOverviewPageProps = {
  params: Promise<{ wsId: string }>;
};

export default async function WorkspaceOverviewPage({
  params,
}: WorkspaceOverviewPageProps): Promise<JSX.Element> {
  const { wsId } = await params;

  const route = routes.workspaceOverview(wsId);
  return <div>Я страница рабочего пространства с ID: {wsId}</div>;
}
