"use client";

import { clsx } from "clsx";
import { forwardRef, useId, useRef, useState } from "react";

import UploadFileIcon from "../../../../public/icons/upload-file.svg";
import Info from "../../../../public/icons/info.svg";
import { Text } from "@/shared/ui/text";

import classes from "./InputFile.module.scss";

import type { InputHTMLAttributes } from "react";
import { Button } from "../button";

export type InputFileProps = {
  description: string;
  className?: string;
  fileName?: string;
  selectedImage?: string;
  onClear?: () => void;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export const InputFile = forwardRef<HTMLInputElement, InputFileProps>(
  (
    {
      description,
      className,
      accept = "image/png,image/jpeg,image/webp",
      disabled,
      fileName,
      selectedImage,
      id: idProp,
      onClear,
      onChange,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = idProp ?? generatedId;
    const inputRef = useRef<HTMLInputElement>(null);

    const setRefs = (node: HTMLInputElement) => {
      inputRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();

      if (inputRef.current) {
        inputRef.current.value = "";
      }
      onClear?.();
    };

    return (
      <label htmlFor={inputId} className={clsx(classes.root, className)}>
        <input
          {...props}
          ref={setRefs}
          id={inputId}
          type="file"
          accept={accept}
          disabled={disabled}
          className={classes.input}
          onChange={onChange}
        />

        <span className={classes.circle} aria-hidden="true">
          {selectedImage ? (
            <img src={selectedImage} className={classes.image} />
          ) : (
            <UploadFileIcon className={classes.icon} />
          )}
        </span>

        <div className={classes.infoWrapper}>
          <div className={classes.description}>
            <Text variant="body-xs" className={classes.text}>
              {fileName ? `Выбран файл: ${" "}${fileName}` : description}
            </Text>
          </div>
          {fileName && !disabled && (
            <Button
              variant="secondary"
              type="button"
              textVariant="body-2xs"
              className={classes.clearBtn}
              onClick={handleClear}
              aria-label="Удалить выбранный файл"
            >
              Удалить
            </Button>
          )}
        </div>
      </label>
    );
  }
);

InputFile.displayName = "InputFile";

export default InputFile;
