import React from "react";
import classes from "./ChooseWorkspaceItem.module.scss";
import { SidebarCollapse, Text } from "@/shared/ui";
import clsx from "clsx";

interface Props {
  name: string;
  imageUrl?: string | null;
  id: string;
  isSidebarOpen: boolean;
}

export const ChooseWorkspaceItem: React.FC<Props> = ({
  name,
  imageUrl,
  id,
  isSidebarOpen,
}) => {
  return (
    <div
      className={clsx(classes.item, {
        [classes.short]: !isSidebarOpen,
      })}
      id={id}
    >
      {imageUrl && (
        <img
          width={20}
          height={20}
          src={`${process.env.NEXT_PUBLIC_BASE_URL}${imageUrl}`}
          alt={name}
          className={classes.image}
        />
      )}
      <SidebarCollapse collapsed={!isSidebarOpen}>
        <Text variant="label-2xs">{name}</Text>
      </SidebarCollapse>
    </div>
  );
};
