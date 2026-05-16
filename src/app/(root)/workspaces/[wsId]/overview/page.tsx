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

  return (
    <div>
      <Link href={routes.workspaceList}>← Все рабочие области</Link>
      <Text variant="title-md" style={{ display: "block", marginTop: "1rem" }}>
        Overview
      </Text>
      <Text variant="body-sm" style={{ display: "block", marginTop: "0.5rem" }}>
        Workspace: {wsId}
      </Text>
    </div>
  );
}
