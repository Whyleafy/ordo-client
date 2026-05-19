"use client";

import { useRef, useState } from "react";
import { useClickAway } from "react-use";
import { Text } from "@/shared/ui";
import clsx from "clsx";
import { useRouter, useParams } from "next/navigation";

import classes from "./choose-workspace.module.scss";
import { ChooseWorkspaceItem } from "../choose-workspace-item/choose-workspace-item";
import { useWorkspaces } from "@/features/workspace/get-workspaces/model/useWorkspaces";
import { routes } from "@/shared/lib/routes";

import Arrow from "../../../../../public/icons/arrow-down.svg";
import { Skeleton } from "@/shared/ui";

export interface Props {
  isSidebarOpen: boolean;
}

export const ChooseWorkspace = ({ isSidebarOpen }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useClickAway(ref, () => {
    setIsOpen(false);
  });

  const router = useRouter();
  const { wsId } = useParams<{ wsId: string }>();

  const { data: workspaces, isLoading } = useWorkspaces();

  const currentWorkspace = workspaces?.find(
    (ws) => String(ws.id) === String(wsId)
  );

  const isReady = workspaces && currentWorkspace;

  if (!isReady) {
    return (
      <>
        <Text
          variant="body-xs"
          className={clsx(classes.title, {
            [classes.showTitle]: isSidebarOpen,
          })}
        >
          Сменить рабочую область
        </Text>
        <Skeleton className={classes.skeleton} height={46} />
      </>
    );
  }

  return (
    <div className={classes.dropdown} ref={ref}>
      {isSidebarOpen && (
        <Text
          variant="body-xs"
          className={clsx(classes.title, {
            [classes.showTitle]: isSidebarOpen,
          })}
        >
          Сменить рабочую область
        </Text>
      )}
      <button
        type="button"
        className={clsx(classes.trigger, {
          [classes.open]: isOpen,
          [classes.short]: !isSidebarOpen,
        })}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <ChooseWorkspaceItem
          isSidebarOpen={isSidebarOpen}
          id={currentWorkspace.id}
          name={currentWorkspace.name}
          imageUrl={currentWorkspace.imageUrl}
        />

        <span
          className={clsx(classes.arrow, isOpen && classes.arrowOpen, {
            [classes.arrowCollapsed]: !isSidebarOpen,
          })}
        >
          <Arrow />
        </span>
      </button>

      {isOpen && (
        <div className={classes.menu}>
          {workspaces
            ?.filter((ws) => ws.id !== currentWorkspace.id)
            .map((ws) => (
              <div
                key={ws.id}
                className={classes.option}
                onClick={() => {
                  setIsOpen(false);

                  if (ws.id !== wsId) {
                    router.push(routes.workspaceOverview(ws.id));
                  }
                }}
              >
                <ChooseWorkspaceItem
                  isSidebarOpen={isSidebarOpen}
                  id={ws.id}
                  name={ws.name}
                  imageUrl={ws.imageUrl}
                />
              </div>
            ))}
        </div>
      )}
    </div>
  );
};
