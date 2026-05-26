"use client";

import { useQuery } from "@tanstack/react-query";
import { Button, Text } from "@/shared/ui";

import classes from "./UserProfile.module.scss";
import Bell from "../../../../../public/icons/bell.svg";
import Settings from "../../../../../public/icons/settings.svg";
import { meQueryOptions } from "@/features/auth/session";
import { UserProfileSkeleton } from "./UserProfile.skeleton";

export const UserProfile = () => {
  const { data, isLoading } = useQuery(meQueryOptions);

  if (isLoading) return <UserProfileSkeleton />;
  const user = data?.user;
  return (
    <div className={classes.profile}>
      {user?.avatarUrl && (
        <img
          className={classes.avatar}
          width={40}
          height={40}
          src={`http://localhost:4200${user.avatarUrl}`}
        />
      )}

      <div>
        {user?.name && (
          <Text variant="label-sm" className={classes.name}>
            {user.name}
          </Text>
        )}
        {user?.email && (
          <Text variant="body-2xs" className={classes.email}>
            {user.email}
          </Text>
        )}
      </div>
      <Button variant="neutral" className={classes.button}>
        <Bell />
      </Button>
      <Button variant="neutral" className={classes.button}>
        <Settings />
      </Button>
    </div>
  );
};
