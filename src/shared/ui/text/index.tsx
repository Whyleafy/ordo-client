import React from "react";

import clsx from "clsx";

import classes from "./index.module.scss";

import type { JSX } from "react";

export type TextVariant =
  | "display-xl"
  | "display-lg"
  | "display-md"
  | "display-sm"
  | "headline-lg"
  | "headline-md"
  | "headline-sm"
  | "headline-xs"
  | "title-lg"
  | "title-md"
  | "title-sm"
  | "title-xs"
  | "title-2xs"
  | "title-3xs"
  | "label-lg"
  | "label-md"
  | "label-sm"
  | "label-xs"
  | "label-2xs"
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "body-xs"
  | "body-2xs"
  | "caption";

export type TextAlign = "left" | "center" | "right";
export type TextWeight = "regular" | "medium" | "bold";

type TextProps<T extends React.ElementType> = {
  as?: T;
  variant?: TextVariant;
  align?: TextAlign;
  weight?: TextWeight;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className">;

const Text = <T extends React.ElementType = "p">({
  as,
  variant = "body-md",
  align = "left",
  weight,
  className,
  children,
  ...props
}: TextProps<T>): JSX.Element => {
  const Component = as ?? "p";

  return (
    <Component
      className={clsx(
        classes.text,
        classes[variant],
        align && classes[`align-${align}`],
        weight && classes[`weight-${weight}`],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Text;
