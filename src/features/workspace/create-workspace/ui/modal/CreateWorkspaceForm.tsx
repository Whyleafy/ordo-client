"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { Controller, useForm } from "react-hook-form";

import { Button, Input, InputFile, Text } from "@/shared/ui";
import inputClasses from "@/shared/ui/input/Input.module.scss";

import {
  createWorkspaceSchema,
  type CreateWorkspaceData,
} from "../../model/create-workspace.schema";
import { useCreateWorkspace } from "../../model/use-create-workspace";
import classes from "./CreateWorkspaceForm.module.scss";
import { useState } from "react";

type CreateWorkspaceFormProps = {
  onSuccess?: () => void;
};

export const CreateWorkspaceForm = ({
  onSuccess,
}: CreateWorkspaceFormProps) => {
  const { mutate, isPending } = useCreateWorkspace({ onSuccess });
  const [selectedImage, setSelectedImage] = useState<string | undefined>();
  const [selectedFileName, setSelectedFileName] = useState<
    string | undefined
  >();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isValid },
  } = useForm<CreateWorkspaceData>({
    mode: "onChange",
    resolver: zodResolver(createWorkspaceSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = (data: CreateWorkspaceData) => {
    mutate(data, {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={classes.upload}>
        <Controller
          name="file"
          control={control}
          render={({ field: { onChange, ref } }) => (
            <InputFile
              ref={ref}
              fileName={selectedFileName}
              description="Загрузите логотип или изображение рабочей области"
              selectedImage={selectedImage}
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                  onChange(file);
                  setSelectedFileName(file.name);
                }
                setSelectedImage(file ? URL.createObjectURL(file) : undefined);
                console.log(selectedImage);
              }}
              onClear={() => {
                (onChange(null),
                  setSelectedImage(undefined),
                  setSelectedFileName(undefined));
              }}
            />
          )}
        />

        {errors.file?.message && (
          <Text variant="body-xs" className={classes.fileError}>
            {errors.file.message}
          </Text>
        )}
      </div>

      <div className={classes.fields}>
        <Input
          required
          fullWidth
          label="Название рабочей области"
          placeholder="Например: Ordo planner"
          autoComplete="off"
          error={errors.name?.message}
          {...register("name")}
        />

        <label
          className={clsx(inputClasses.label, inputClasses.fullWidth)}
          data-error={errors.description?.message || undefined}
        >
          <span className={inputClasses.text}>
            <Text variant="title-3xs" as="span">
              Описание
            </Text>
          </span>

          <div className={inputClasses.inputWrapper}>
            <textarea
              className={`${inputClasses.input} ${classes.textarea}`}
              draggable={false}
              placeholder="Например: Планировщик задач с динамической настройкой проектов и досок с задачами"
              rows={4}
              {...register("description")}
            />
          </div>
        </label>
      </div>

      <Button
        type="submit"
        size="large"
        fullWidth
        loading={isPending}
        disabled={!isValid || isPending}
        textVariant="body-sm"
      >
        Создать рабочую область
      </Button>
    </form>
  );
};

export default CreateWorkspaceForm;
