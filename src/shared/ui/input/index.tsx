import { clsx } from "clsx";
import { forwardRef } from "react";

import classes from "./index.module.scss";
import { Text } from "@/shared/ui";

import type {
  DetailedHTMLProps,
  HTMLInputTypeAttribute,
  InputHTMLAttributes,
} from "react";

export type InputProps = {
  type?: Extract<
    HTMLInputTypeAttribute,
    "text" | "email" | "number" | "password" | "search" | "tel" | "url"
  >;
  label?: string;
  note?: string;
  endContent?: React.ReactNode;
  startContent?: React.ReactNode;
  fullWidth?: boolean;
  error?: string | undefined;
} & Omit<
  DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
  "children" | "type"
>;

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = "text",
      label,
      note,
      error,
      disabled = false,
      tabIndex = 0,
      className,
      endContent,
      startContent,
      style,
      fullWidth,
      onKeyDown,
      ...props
    },
    forwardedRef,
  ) => {
    const hasStart = Boolean(startContent);
    const hasEnd = Boolean(endContent);

    return (
      <label
        style={style}
        className={clsx(classes.label, className, {
          [classes.disabled]: disabled,
          [classes.fullWidth]: fullWidth,
        })}
        data-note={note || undefined}
        data-error={error || undefined}
        style={
          {
            ...style,
            ["--has-start" as any]: hasStart ? 1 : 0,
            ["--has-end" as any]: hasEnd ? 1 : 0,
          } as React.CSSProperties
        }
      >
        {label && (
          <span className={classes.text}>
            <Text variant="title-3xs" as="span">
              {label}
            </Text>

            {props.required && (
              <span className={classes.required} aria-hidden="true">
                *
              </span>
            )}
          </span>
        )}

        <div className={classes.inputWrapper}>
          {hasStart && (
            <span className={classes.startContent}>{startContent}</span>
          )}

          <input
            {...props}
            type={type}
            className={classes.input}
            tabIndex={tabIndex}
            ref={forwardedRef}
            disabled={disabled}
            onKeyDown={
              type === "number"
                ? (event) =>
                    ["e", "+", "-"].includes(event.key.toLowerCase())
                      ? event.preventDefault()
                      : onKeyDown?.(event)
                : onKeyDown
            }
          />

          {hasEnd && <span className={classes.endContent}>{endContent}</span>}
        </div>
      </label>
    );
  },
);

export default Input;
