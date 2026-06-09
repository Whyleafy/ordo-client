"use client";

import clsx from "clsx";
import Link from "next/link";
import React, { useRef } from "react";
import { useClickAway } from "react-use";

import { Skeleton, SidebarCollapse, Text } from "@/shared/ui";

import Layers from "../../../../../public/icons/layers.svg";
import LayersFilled from "../../../../../public/icons/layers-filled.svg";
import Arrow from "../../../../../public/icons/arrow-down.svg";

import classes from "./NestedProjectMenu.module.scss";
import { CreateProjectModal } from "@/features/project";

const NAV_SKELETON_COUNT = 4;

interface ProjectItem {
  id: string;
  name: string;
  href: string;
  isActive: boolean;
  wsId?: string;
}

interface Props {
  className?: string;
  isOpen: boolean;
  isLoading?: boolean;
  onToggle: () => void;
  projects: ProjectItem[];
  isSidebarOpen: boolean;
  wsId: string;
}

export const NestedProjectMenu: React.FC<Props> = ({
  className,
  isOpen,
  isLoading,
  onToggle,
  projects,
  isSidebarOpen,
  wsId,
}) => {
  const ref = useRef<HTMLElement>(null);
  const hasActiveProject = projects.some((project) => project.isActive);
  const isPopover = !isSidebarOpen;

  useClickAway(ref, () => {
    if (isOpen && isPopover) {
      onToggle();
    }
  });

  const handleProjectClick = () => {
    if (isPopover && isOpen) {
      onToggle();
    }
  };

  const projectLinks = projects.map((project) => (
    <Link
      key={project.id}
      href={project.href}
      className={clsx(classes.item, {
        [classes.activeItem]: project.isActive,
        [classes.popoverItem]: isPopover,
      })}
      onClick={handleProjectClick}
    >
      <Text variant="body-sm">{project.name}</Text>
    </Link>
  ));

  const menuPanel = (
    <>
      {projects.length > 0 && (
        <div
          className={clsx({
            [classes.menu]: isSidebarOpen,
            [classes.popoverList]: isPopover,
          })}
        >
          {projectLinks}
        </div>
      )}
      <div
        className={clsx({
          [classes.popoverFooter]: isPopover,
          [classes.empty]: projects.length === 0,
        })}
      >
        <CreateProjectModal
          wsId={wsId}
          buttonTextVariant="body-xs"
          className={isPopover ? classes.createButton : undefined}
        >
          + Добавить проект
        </CreateProjectModal>
      </div>
    </>
  );

  if (isLoading) {
    return (
      <nav className={clsx(classes.nav, className)}>
        {Array.from({ length: 1 }).map((_, index) => (
          <Skeleton key={index} className={classes.skeleton} height={40} />
        ))}
      </nav>
    );
  }

  return (
    <nav
      className={clsx(classes.nav, className, {
        [classes.navPopover]: isPopover,
      })}
      ref={ref}
    >
      <button
        type="button"
        className={clsx(classes.trigger, {
          [classes.open]: hasActiveProject || (isPopover && isOpen),
        })}
        onClick={onToggle}
      >
        <div className={classes.left}>
          <div
            className={clsx(classes.iconWrapper, {
              [classes.activeIcon]: hasActiveProject,
            })}
          >
            {hasActiveProject ? <LayersFilled /> : <Layers />}
          </div>

          <SidebarCollapse collapsed={!isSidebarOpen}>
            <Text variant="body-md">Проекты</Text>
          </SidebarCollapse>
        </div>

        <span
          className={clsx(classes.arrow, {
            [classes.arrowOpen]: isOpen,
            [classes.arrowCollapsed]: !isSidebarOpen,
          })}
        >
          <Arrow />
        </span>
      </button>

      {isOpen &&
        (isPopover ? (
          <div className={classes.popover}>{menuPanel}</div>
        ) : (
          <div className={classes.inlinePanel}>{menuPanel}</div>
        ))}
    </nav>
  );
};
