import React, { FC, ReactNode } from "react";
import classes from "./DashedCard.module.scss";
import { clsx } from "clsx";

interface indexProps {
  className?: string;
  children: ReactNode;
}

export const DashedCard: FC<indexProps> = ({ className, children }) => {
  return <div className={clsx(classes.card, className)}>{children}</div>;
};
