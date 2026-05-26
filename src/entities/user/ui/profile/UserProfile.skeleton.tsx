import { Skeleton } from "@/shared/ui";
import classes from "./UserProfile.module.scss";

export const UserProfileSkeleton = () => {
  return (
    <div className={classes.profile}>
      <Skeleton height={46} width={140} />
      <Skeleton height={46} width={46} />
      <Skeleton height={46} width={46} />
    </div>
  );
};
