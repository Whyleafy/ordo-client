import classes from "./WorkspaceHeader.module.scss";
import Logo from "../../../../public/icons/ordo-logo.svg";
import { UserProfile, UserProfileSkeleton } from "@/entities/user";
import { Suspense } from "react";

export const WorkspaceHeader = () => {
  return (
    <header className={classes.header}>
      <Logo width={120} height={42} />
      <div className={classes.userActions}>
        <Suspense fallback={<UserProfileSkeleton />}>
          <UserProfile />
        </Suspense>
      </div>
    </header>
  );
};
