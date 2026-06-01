"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { BoardSwitcher } from "../board-switcher/BoardSwitcher";
import { TopBar } from "../top-bar";

import classes from "./WorkspaceShell.module.scss";

type WorkspaceShellProps = {
  children: ReactNode;
};

export const WorkspaceShell = ({ children }: WorkspaceShellProps) => {
  const pathname = usePathname();
  const showBoardSwitcher = /\/projects\/[^/]+\/boards/.test(pathname);

  return (
    <>
      <TopBar />
      {showBoardSwitcher && <BoardSwitcher />}
      <main className={classes.content}>{children}</main>
    </>
  );
};
