"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button, Checkbox, Input, Text } from "@/shared/ui";
import Link from "next/link";
import LoginIcon from "../../../../../../public/icons/login-icon.svg";

import {
  RegisterStep3Data,
  registerStep3Schema,
} from "../../model/register.scheme";
import { useWizardStore } from "../../model/register.store";
import { useRegister } from "../../model/use-register";
import classes from "../RegisterWizard.module.scss";

export const ThirdStep = () => {
  const [agree, setAgree] = useState(false);
  const { data, update } = useWizardStore();
  const { mutate, isPending } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterStep3Data>({
    mode: "onChange",
    defaultValues: {
      password: data.password ?? "",
      confirmPassword: data.confirmPassword ?? "",
    },
    resolver: zodResolver(registerStep3Schema),
  });

  const onSubmit = (values: RegisterStep3Data) => {
    update(values);
    const { confirmPassword: _, ...payload } = { ...data, ...values };
    mutate(payload);
  };

  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={classes.inputs}>
        <Input
          label="Пароль"
          type="password"
          placeholder="*******"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <Input
          label="Повторите пароль"
          type="password"
          placeholder="*******"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
      </div>

      <div className={classes.actions}>
        <Checkbox
          label="Согласен с условиями пользования"
          checked={agree}
          onChange={() => setAgree((prev) => !prev)}
        />
        <Link className={classes.link} href="/reset">
          <Text variant="body-sm">Забыли пароль?</Text>
        </Link>
      </div>

      <Button
        className={classes.button}
        textVariant="body-sm"
        fullWidth
        disabled={!agree && !isValid}
        loading={isPending}
        size="large"
        type="submit"
      >
        <LoginIcon />
        Создать аккаунт
      </Button>

      <Text className={classes.footer} variant="body-md">
        Есть аккаунт? <Link href="/auth/login">Войти</Link>
      </Text>
    </form>
  );
};
