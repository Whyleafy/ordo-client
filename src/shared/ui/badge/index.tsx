import clsx from "clsx";

import classes from "./index.module.scss";

import type { FC } from "react";

interface BadgeProps {
  className?: string;
  priority?: "high" | "low" | "medium";
}

const Badge: FC<BadgeProps> = ({ className, priority }) => (
  <div
    className={clsx(classes.badge, className, {
      [classes.high]: priority === "high",
      [classes.low]: priority === "low",
      [classes.medium]: priority === "medium",
    })}
  >
    <p className={classes.text}>{priority}</p>
  </div>
);

export default Badge;
