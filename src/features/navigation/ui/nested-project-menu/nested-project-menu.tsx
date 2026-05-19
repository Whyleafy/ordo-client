"use client";

import clsx from "clsx";
import Link from "next/link";
import React from "react";

import { Button, Skeleton, Text } from "@/shared/ui";

import Layers from "../../../../../public/icons/layers.svg";
import LayersFilled from "../../../../../public/icons/layers-filled.svg";
import Arrow from "../../../../../public/icons/arrow-down.svg";

import classes from "./nested-project-menu.module.scss";

const NAV_SKELETON_COUNT = 4;

interface ProjectItem {
  id: string;
  name: string;
  href: string;
  isActive: boolean;
}

interface Props {
  className?: string;
  isOpen: boolean;
  isLoading?: boolean;
  onToggle: () => void;
  projects: ProjectItem[];
  isSidebarOpen: boolean;
}

export const NestedProjectMenu: React.FC<Props> = ({
  className,
  isOpen,
  isLoading,
  onToggle,
  projects,
  isSidebarOpen,
}) => {
  const hasActiveProject = projects.some((project) => project.isActive);

  if (isLoading) {
    return (
      <nav className={clsx(classes.nav, className)}>
        {Array.from({ length: NAV_SKELETON_COUNT }).map((_, index) => (
          <Skeleton key={index} className={classes.skeleton} height={20} />
        ))}
      </nav>
    );
  }

  return (
    <nav className={clsx(classes.nav, className)}>
      <button
        type="button"
        className={clsx(classes.trigger, {
          [classes.open]: hasActiveProject,
          [classes.short]: !isSidebarOpen,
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

          {isSidebarOpen && <Text variant="body-md">Проекты</Text>}
        </div>

        <span
          className={clsx(classes.arrow, {
            [classes.arrowOpen]: isOpen,
          })}
        >
          {isSidebarOpen && <Arrow />}
        </span>
      </button>

      {isOpen && (
        <div>
          <div className={classes.menu}>
            {projects.map((project) => (
              <Link
                key={project.id}
                href={project.href}
                className={clsx(classes.item, {
                  [classes.activeItem]: project.isActive,
                })}
              >
                {!isSidebarOpen && (
                  <Text variant="body-sm">{project.name}</Text>
                )}
              </Link>
            ))}
          </div>
          <div>
            <Button
              className={classes.button}
              textVariant="body-xs"
              variant="tertiary"
            >
              + Добавить проект
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
