import clsx from "clsx";

import { Colors } from "@/entities/project/model/project.types";
import { Button, Text } from "@/shared/ui";

import classes from "./ColorPicker.module.scss";

type ColorPickerProps = {
  value: Colors;
  onChange: (value: Colors) => void;
  colors: readonly {
    value: Colors;
    label: string;
    hex: string;
  }[];
};

export const ColorPicker = ({ value, onChange, colors }: ColorPickerProps) => {
  return (
    <div className={classes.root}>
      {colors.map((color) => (
        <div key={color.value} className={classes.value}>
          <Button
            type="button"
            variant="neutral-text"
            title={color.label}
            aria-label={color.label}
            onClick={(e) => {
              e.preventDefault();
              onChange(color.value);
            }}
            className={clsx(classes.color, {
              [classes.active]: value === color.value,
            })}
            style={{
              backgroundColor: color.hex,
            }}
          />

          <Text className={classes.text} variant="body-xs">
            {color.label}
          </Text>
        </div>
      ))}
    </div>
  );
};
