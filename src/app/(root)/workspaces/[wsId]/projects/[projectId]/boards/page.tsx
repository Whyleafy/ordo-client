import type { JSX } from "react";
import Link from "next/link";

import { routes } from "@/shared/lib/routes";
import { Text } from "@/shared/ui";

type ProjectBoardsPageProps = {
  params: Promise<{ wsId: string; projectId: string }>;
};

export default async function ProjectBoardsPage({
  params,
}: ProjectBoardsPageProps): Promise<JSX.Element> {
  const { wsId, projectId } = await params;

  return (
    <div>
      <Link href={routes.workspaceOverview(wsId)}>← Overview</Link>
      <Text variant="title-md" style={{ display: "block", marginTop: "1rem" }}>
        Boards
      </Text>
      <Text variant="body-sm" style={{ display: "block", marginTop: "0.5rem" }}>
        Workspace: {wsId}
      </Text>
      <Text variant="body-sm" style={{ display: "block", marginTop: "0.25rem" }}>
        Project: {projectId}
      </Text>
    </div>
  );
}
