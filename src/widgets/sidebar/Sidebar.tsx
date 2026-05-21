"use client";

import { ChooseWorkspace, ProjectsNav } from "@/features/navigation";
import React, { useState } from "react";
import classes from "./Sidebar.module.scss";
import Logo from "../../../public/icons/ordo-logo.svg";
import { Button, SidebarCollapse, Text } from "@/shared/ui";
import CloseSidebar from "../../../public/icons/sidebar-close.svg";
import clsx from "clsx";
import Link from "next/link";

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
      className={clsx(classes.sidebar, className, {
        [classes.collapsed]: !isSidebarOpen,
      })}
    >
      <div
        className={clsx(classes.header, {
          [classes.headerCollapsed]: !isSidebarOpen,
        })}
      >
        {isSidebarOpen && (
          <Link href="/workspace" className={classes.logoWrap}>
            <Logo width={120} height={42} />
          </Link>
        )}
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
      <div
        className={clsx({
          [classes.short]: !isSidebarOpen,
        })}
      >
        <SidebarCollapse collapsed={!isSidebarOpen}>
          <Text variant="body-sm" className={classes.text}>
            Главное меню
          </Text>
        </SidebarCollapse>
        <ProjectsNav isSidebarOpen={isSidebarOpen} />
      </div>
    </aside>
  );
};
