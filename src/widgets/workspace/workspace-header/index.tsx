import classes from "./index.module.scss";
import Logo from "../../../../public/icons/ordo-logo.svg";
import { UserProfile } from "@/entities/user/ui/profile";
import { Button } from "@/shared/ui";

export const WorkspaceHeader = () => {
  return (
    <header className={classes.header}>
      <Logo width={120} height={42} />
      <div className={classes.userActions}>
        <UserProfile />
      </div>
    </header>
  );
};
