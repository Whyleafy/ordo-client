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

  return <div>Я страница проекта с ID: {projectId}</div>;
}
