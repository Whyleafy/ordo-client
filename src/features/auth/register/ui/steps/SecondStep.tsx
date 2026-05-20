"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { Button, Input, Text } from "@/shared/ui";
import Link from "next/link";

import {
  RegisterStep2Data,
  registerStep2Schema,
} from "../../model/register.scheme";
import { useWizardStore } from "../../model/register.store";
import classes from "../RegisterWizard.module.scss";

export const SecondStep = () => {
  const { data, update } = useWizardStore();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterStep2Data>({
    mode: "onChange",
    defaultValues: { email: data.email ?? "" },
    resolver: zodResolver(registerStep2Schema),
  });

  const onSubmit = (values: RegisterStep2Data) => {
    update(values);
    router.push("/auth/register/step-3");
  };

  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={classes.inputs}>
        <Input
          label="Почта"
          type="email"
          placeholder="ivan@email.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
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
