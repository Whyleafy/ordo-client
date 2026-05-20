import clsx from "clsx";
import React from "react";

import classes from "./SidebarCollapse.module.scss";

interface Props {
  collapsed: boolean;
  children: React.ReactNode;
  className?: string;
}

export const SidebarCollapse: React.FC<Props> = ({
  collapsed,
  children,
  className,
}) => {
  return (
    <div
      className={clsx(classes.wrap, collapsed && classes.collapsed, className)}
      aria-hidden={collapsed}
    >
      <div className={classes.inner}>{children}</div>
    </div>
  );
};
