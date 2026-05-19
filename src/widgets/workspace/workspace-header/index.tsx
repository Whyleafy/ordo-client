import classes from "./index.module.scss";
import Logo from "../../../../public/icons/ordo-logo.svg";
import Bell from "../../../../public/icons/bell.svg";
import Settings from "../../../../public/icons/settings.svg";
import { UserProfile } from "@/entities/user/ui/profile";
import { Button } from "@/shared/ui";

export const WorkspaceHeader = () => {
  return (
    <header className={classes.header}>
      <Logo width={120} height={42} />
      <div className={classes.userActions}>
        <UserProfile />
        <Button variant="neutral" className={classes.button}>
          <Bell />
        </Button>
        <Button variant="neutral" className={classes.button}>
          <Settings />
        </Button>
      </div>
    </header>
  );
};
