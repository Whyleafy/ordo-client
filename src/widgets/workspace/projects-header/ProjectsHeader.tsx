import classes from "./ProjectsHeader.module.scss";
import { UserProfile } from "@/entities/user";
import { useWorkspace } from "@/features/workspace";
import { Text } from "@/shared/ui";
import { useParams } from "next/navigation";

export const ProjectsHeader = () => {
  return (
    <header className={classes.header}>
      <Text variant="title-md">Управление проектом</Text>
      <UserProfile />
    </header>
  );
};
