"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { Button, Input, Text } from "@/shared/ui";
import Link from "next/link";

import {
  RegisterStep1Data,
  registerStep1Schema,
} from "../../model/register.scheme";
import { useWizardStore } from "../../model/register.store";
import classes from "../RegisterWizard.module.scss";

export const FirstStep = () => {
  const { data, update } = useWizardStore();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterStep1Data>({
    mode: "onChange",
    defaultValues: { name: data.name ?? "" },
    resolver: zodResolver(registerStep1Schema),
  });

  const onSubmit = (values: RegisterStep1Data) => {
    update(values);
    router.push("/auth/register/step-2");
  };

  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={classes.inputs}>
        <Input
          label="Имя"
          type="text"
          placeholder="Антон"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
      </div>

      <Button
        className={classes.button}
        textVariant="body-sm"
        fullWidth
        disabled={!isValid}
        size="large"
        type="submit"
      >
        Продолжить
      </Button>

      <Text className={classes.footer} variant="body-md">
        Есть аккаунт? <Link href="/auth/login">Войти</Link>
      </Text>
    </form>
  );
};
