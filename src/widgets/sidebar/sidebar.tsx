"use client";

import { ChooseWorkspace, ProjectsNav } from "@/features/navigation";
import React, { useState } from "react";
import classes from "./sidebar.module.scss";
import Logo from "../../../public/icons/ordo-logo.svg";
import ShortLogo from "../../../public/icons/short-logo.svg";
import { Button } from "@/shared/ui";
import CloseSidebar from "../../../public/icons/sidebar-close.svg";
import { Text } from "@/shared/ui";
import clsx from "clsx";

interface Props {
  className?: string;
}

export const Sidebar: React.FC<Props> = ({ className }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  const handleToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  return (
    <aside
      className={clsx(classes.sidebar, {
        [classes.collapsed]: !isSidebarOpen,
      })}
    >
      <div className={classes.header}>
        {isSidebarOpen && <Logo width={120} height={42} />}
        <Button
          className={classes.button}
          variant="neutral-text"
          onClick={handleToggle}
        >
          <CloseSidebar
            className={clsx({
              [classes.openSidebar]: !isSidebarOpen,
            })}
          />
        </Button>
      </div>
      <ChooseWorkspace isSidebarOpen={isSidebarOpen} />
      <div>
        {isSidebarOpen && (
          <Text variant="body-sm" className={classes.text}>
            Главное меню
          </Text>
        )}
        <ProjectsNav isSidebarOpen={isSidebarOpen} />
      </div>
    </aside>
  );
};
