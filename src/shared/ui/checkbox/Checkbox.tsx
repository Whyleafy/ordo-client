import { clsx } from "clsx";
import {
  DetailedHTMLProps,
  forwardRef,
  InputHTMLAttributes,
  ReactNode,
  useId,
} from "react";

import { Text } from "@/shared/ui";

import classes from "./styles/index.module.scss";

export type CheckboxProps = {
  label?: ReactNode;
  labelPlacement?: "left" | "right" | "top" | "bottom";
  size?: "small" | "medium" | "large";
} & Omit<
  DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
  "children" | "type" | "size"
>;

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      className,
      id,
      labelPlacement = "right",
      tabIndex = 0,
      size = "medium",
      style,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();

    return (
      <label
        htmlFor={id ?? generatedId}
        style={style}
        className={clsx(
          classes.checkbox,
          classes[labelPlacement],
          classes[size],
          { [classes.disabled]: props.disabled },
          className,
        )}
      >
        <input
          {...props}
          tabIndex={tabIndex}
          ref={ref}
          type="checkbox"
          id={id ?? generatedId}
        />
        <span className={classes.box}>
          <svg
            width="12"
            height="9"
            viewBox="0 0 12 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.92644 0.203439C10.198 -0.0677541 10.637 -0.0678721 10.9084 0.203439C11.1798 0.474174 11.1797 0.914574 10.9084 1.18543L3.96399 8.12987C3.83352 8.25961 3.65619 8.33256 3.47232 8.33264H3.46892C3.28368 8.33182 3.107 8.25763 2.97725 8.1258L0.199475 5.3053C-0.0697634 5.0317 -0.0658659 4.59201 0.207613 4.32331C0.481188 4.05465 0.920161 4.05729 1.1896 4.33077L3.47638 6.65282L9.92644 0.203439Z"
              fill="currentColor"
            />
          </svg>
        </span>
        {label && (
          <Text variant="body-sm" className={classes.label}>
            {label}
          </Text>
        )}
      </label>
    );
  },
);

export default Checkbox;
