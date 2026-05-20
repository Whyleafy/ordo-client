"use client";

import { clsx } from "clsx";
import { forwardRef, useState } from "react";

import classes from "./Input.module.scss";
import { Text } from "@/shared/ui";
import EyeIcon from "../../../../public/icons/eye.svg";
import EyeSlashIcon from "../../../../public/icons/eye-slash.svg";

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
  startSlot?: React.ReactNode;
  endSlot?: React.ReactNode;
  showPasswordToggle?: boolean;
  fullWidth?: boolean;
  error?: string | undefined;
} & Omit<
  DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
  "children" | "type"
>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = "text",
      label,
      note,
      error,
      disabled = false,
      tabIndex = 0,
      className,
      startSlot,
      endSlot,
      showPasswordToggle = true,
      style,
      fullWidth,
      onKeyDown,
      onChange,
      ...props
    },
    forwardedRef,
  ) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const isPasswordField = type === "password";
    const hasPasswordToggle = isPasswordField && showPasswordToggle;
    const inputType =
      isPasswordField && isPasswordVisible ? "text" : type;

    const hasStart = Boolean(startSlot);
    const hasEnd = Boolean(endSlot) || hasPasswordToggle;
    const isEmailField = type === "email";

    const handleChange: InputHTMLAttributes<HTMLInputElement>["onChange"] = (
      event,
    ) => {
      if (isEmailField) {
        event.target.value = event.target.value.toLowerCase();
      }

      onChange?.(event);
    };

    return (
      <label
        className={clsx(classes.label, className, {
          [classes.disabled]: disabled,
          [classes.fullWidth]: fullWidth,
        })}
        data-note={note || undefined}
        data-error={error || undefined}
        style={
          {
            ...style,
            ["--has-start" as string]: hasStart ? 1 : 0,
            ["--has-end" as string]: hasEnd ? 1 : 0,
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
          {hasStart && <span className={classes.startSlot}>{startSlot}</span>}

          <input
            {...props}
            type={inputType}
            className={classes.input}
            tabIndex={tabIndex}
            ref={forwardedRef}
            disabled={disabled}
            onChange={handleChange}
            onKeyDown={
              type === "number"
                ? (event) =>
                    ["e", "+", "-"].includes(event.key.toLowerCase())
                      ? event.preventDefault()
                      : onKeyDown?.(event)
                : onKeyDown
            }
          />

          {hasEnd && (
            <span className={classes.endSlot}>
              {endSlot}
              {hasPasswordToggle && (
                <button
                  type="button"
                  className={classes.passwordToggle}
                  tabIndex={-1}
                  disabled={disabled}
                  aria-label={
                    isPasswordVisible ? "Скрыть пароль" : "Показать пароль"
                  }
                  onClick={() => setIsPasswordVisible((prev) => !prev)}
                >
                  <span
                    key={isPasswordVisible ? "visible" : "hidden"}
                    className={classes.toggleIcon}
                  >
                    {isPasswordVisible ? <EyeSlashIcon /> : <EyeIcon />}
                  </span>
                </button>
              )}
            </span>
          )}
        </div>
      </label>
    );
  },
);

Input.displayName = "Input";
