import classes from "./ProjectsHeader.module.scss";
import { UserProfile } from "@/entities/user";
import { Text } from "@/shared/ui";

export const ProjectsHeader = () => {
  return (
    <header className={classes.header}>
      <Text variant="title-md">Управление проектом</Text>
      <UserProfile />
    </header>
  );
};
