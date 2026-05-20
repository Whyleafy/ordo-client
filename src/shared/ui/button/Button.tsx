import clsx from "clsx";

import classes from "./styles/index.module.scss";
import { Text, TextVariant } from "@/shared/ui";

import type { ButtonHTMLAttributes, JSX, ReactNode, Ref } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: Ref<HTMLButtonElement>;
  className?: string;
  children?: ReactNode;
  textVariant?: TextVariant;
  variant?: "primary" | "secondary" | "tertiary" | "neutral" | "neutral-text";
  size?: "tiny" | "small" | "medium" | "large";
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
  htmlDisabled?: boolean;
};

const Button = ({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  textVariant = "body-md",
  fullWidth = false,
  trailingIcon,
  leadingIcon,
  loading = false,
  htmlDisabled = disabled || loading,
  tabIndex = 0,
  type = "button",
  className,
  ref,
  ...props
}: ButtonProps): JSX.Element => (
  <button
    {...props}
    ref={ref}
    disabled={htmlDisabled}
    tabIndex={disabled || loading ? -1 : tabIndex}
    className={clsx(
      classes.button,
      className,
      classes[variant],
      classes[size],
      {
        [classes.disabled]: disabled,
        [classes["has-leading-icon"]]: leadingIcon,
        [classes["has-trailing-icon"]]: trailingIcon,
        [classes.loading]: loading,
        [classes.fullWidth]: fullWidth,
      }
    )}
  >
    {loading ? (
      <svg className={classes.icon} viewBox="0 0 50 50">
        <circle
          cx="25"
          cy="25"
          fill="none"
          r="20"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="5"
        >
          <animateTransform
            attributeName="transform"
            dur="2s"
            repeatCount="indefinite"
            type="rotate"
            values="0 25 25;360 25 25"
          />
          <animate
            attributeName="stroke-dasharray"
            dur="1.5s"
            repeatCount="indefinite"
            values="1 150;90 150;1 150"
          />
          <animate
            attributeName="stroke-dashoffset"
            dur="1.5s"
            repeatCount="indefinite"
            values="0;-35;-124"
          />
        </circle>
      </svg>
    ) : null}
    <>
      {leadingIcon && (
        <span className={classes.iconWrapper}>{leadingIcon}</span>
      )}
      <Text variant={textVariant} className={classes.children}>
        {children}
      </Text>
      {trailingIcon && (
        <span className={classes.iconWrapper}>{trailingIcon}</span>
      )}
    </>
  </button>
);

export default Button;
