import React from "react";
import classes from "./choose-workspace-item.module.scss";
import { Text } from "@/shared/ui";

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
    <div className={classes.item} id={id}>
      {imageUrl && (
        <img
          width={20}
          height={20}
          src={`${process.env.NEXT_PUBLIC_BASE_URL}${imageUrl}`}
          alt={name}
        />
      )}
      {isSidebarOpen && <Text variant="label-2xs">{name}</Text>}
    </div>
  );
};
