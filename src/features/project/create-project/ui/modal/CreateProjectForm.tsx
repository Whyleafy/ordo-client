import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Colors } from "@/entities/project/model/project.types";
import { Button, Input, Text } from "@/shared/ui";
import { ColorPicker } from "./ColorPicker";
import classes from "./CreateProjectForm.module.scss";
import {
  CreateProjectData,
  createProjectSchema,
} from "../../model/create-project.schema";
import { useCreateProject } from "../../model/useCreateProject";

const PROJECT_COLORS = [
  { value: Colors.RED, label: "Красный", hex: "#F21F0F" },
  { value: Colors.BLUE, label: "Синий", hex: "#2A6FF3" },
  { value: Colors.GREEN, label: "Зеленый", hex: "#409343" },
  { value: Colors.YELLOW, label: "Желтый", hex: "#FF9900" },
  { value: Colors.TEAL, label: "Бирюзовый", hex: "#0097AB" },
] as const;

export interface FormProps {
  onSuccess: () => void;
  wsId: string;
}

export const CreateProjectForm = ({ wsId, onSuccess }: FormProps) => {
  const [color, setColor] = useState<Colors>(Colors.BLUE);

  const { mutate, isPending } = useCreateProject({
    onSuccess: () => reset(),
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isValid },
  } = useForm<CreateProjectData>({
    mode: "onChange",
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: "",
      description: "",
      color: Colors.BLUE,
    },
  });

  const handleColorChange = (newColor: Colors) => {
    setColor(newColor);
    setValue("color", newColor);
  };

  const onSubmit = (data: CreateProjectData) => {
    mutate(
      { wsId, data },
      {
        onSuccess: () => {
          (reset(), onSuccess());
        },
      }
    );
  };

  return (
    <form
      className={classes.form}
      onSubmit={handleSubmit(onSubmit, (err) => console.log(err))}
    >
      <Input
        type="text"
        label="Имя проекта"
        {...register("name")}
        error={errors.name?.message}
      />

      <Input
        type="text"
        label="Описание проекта"
        {...register("description")}
        error={errors.description?.message}
      />

      <div className={classes.pick}>
        <Text variant="label-sm">Выберите цвет проекта</Text>
        <ColorPicker
          value={color}
          onChange={handleColorChange}
          colors={PROJECT_COLORS}
        />
      </div>

      <Button fullWidth type="submit" disabled={isPending || !isValid}>
        Создать
      </Button>
    </form>
  );
};
