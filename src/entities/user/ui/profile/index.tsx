"use client";

import { useQuery } from "@tanstack/react-query";
import { Skeleton, Text } from "@/shared/ui/index";

import classes from "./index.module.scss";
import { meQueryOptions } from "@/features/auth/session/model/me-query-options";

export const UserProfile = () => {
  const { data, isLoading } = useQuery(meQueryOptions);
  const user = data?.user;
  console.log(user);

  if (isLoading) {
    return <Skeleton height={46} width={120} />;
  }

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
    </div>
  );
};
