import classes from "./index.module.scss";
import { UserProfile } from "@/entities/user/ui/profile";
import { useWorkspace } from "@/features/workspace/get-workspace/model/useWorkspace";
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
