import clsx from "clsx";
import { ReactNode } from "react";

import classes from "./Skeleton.module.scss";

type SkeletonVariant = "default" | "blur";

interface SkeletonBlockProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  style?: React.CSSProperties;
  className?: string;
  dataTestId?: string;
  text?: ReactNode;
  variant?: SkeletonVariant;
}

export const Skeleton = ({
  dataTestId,
  width,
  height,
  variant = "default",
  borderRadius = "8px",
  style = {},
  className = "",
  text = "",
}: SkeletonBlockProps) => {
  return (
    <div
      data-testid={dataTestId}
      className={clsx(classes.skeleton, classes[variant], className)}
      style={{ width, height, borderRadius, ...style }}
    >
      {text}
    </div>
  );
};
