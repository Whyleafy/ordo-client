"use client";

import clsx from "clsx";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

import { useProjectBoards } from "@/entities/board";
import { routes } from "@/shared/lib/routes";
import { Text } from "@/shared/ui";

import PlusIcon from "../../../../public/icons/plus.svg";

import classes from "./BoardSwitcher.module.scss";

export const BoardSwitcher = () => {
  const { wsId, projectId, boardId } = useParams<{
    wsId: string;
    projectId: string;
    boardId?: string;
  }>();
  const pathname = usePathname();
  const { data: boards = [], isLoading } = useProjectBoards(wsId, projectId);

  if (!pathname.includes("/projects/") || !projectId) {
    return null;
  }

  if (isLoading && boards.length === 0) {
    return <div className={classes.switcher} aria-hidden />;
  }

  return (
    <nav className={classes.switcher} aria-label="Доски проекта">
      <ul className={classes.list}>
        {boards.map((board) => {
          const isActive =
            boardId === board.id ||
            (!boardId && pathname.endsWith("/boards") && board.isDefault);

          return (
            <li key={board.id}>
              <Link
                href={routes.projectBoard(wsId, projectId, board.id)}
                className={clsx(classes.tab, { [classes.active]: isActive })}
              >
                <Text
                  as="span"
                  variant="body-sm"
                  className={clsx(classes.label, {
                    [classes.labelActive]: isActive,
                  })}
                >
                  {board.name}
                </Text>
              </Link>
            </li>
          );
        })}
        <li>
          <button type="button" className={classes.addButton}>
            <PlusIcon className={classes.addIcon} aria-hidden />
            <Text as="span" variant="body-sm" className={classes.addLabel}>
              Add Board
            </Text>
          </button>
        </li>
      </ul>
    </nav>
  );
};
