import type { JSX } from "react";

type ProjectBoardPageProps = {
  params: Promise<{ wsId: string; projectId: string; boardId: string }>;
};

export default async function ProjectBoardPage({
  params,
}: ProjectBoardPageProps): Promise<JSX.Element> {
  const { projectId, boardId } = await params;

  return (
    <div>
      Проект {projectId}, доска {boardId}
    </div>
  );
}
