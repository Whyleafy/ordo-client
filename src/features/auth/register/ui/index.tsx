"use client";

import { JSX } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import classes from "./index.module.scss";
import { Button, Checkbox, Input } from "@/shared/ui";
import { useRegister } from "..";
import Link from "next/link";
import { Text } from "@/shared/ui";

const RegisterForm = (): JSX.Element => {
  const { register, handleSubmit, reset } = useForm({
    mode: "onChange",
  });

  const { mutate, isPending } = useRegister();

  const onSubmit: SubmitHandler = (data: any) => {
    mutate(data);
    console.log(data);
  };
  return (
    <form className={classes.form}>
      <div className={classes.inputs}>
        <Input
          className={classes.input}
          label="Имя"
          type="text"
          placeholder="Иван"
          autoComplete="name"
          {...register("name")}
        />
        <Input
          className={classes.input}
          label="Почта"
          type="email"
          placeholder="ivan@email.com"
          autoComplete="email"
          {...register("email")}
        />
        <Input
          className={classes.input}
          label="Пароль"
          type="password"
          placeholder="*******"
          autoComplete="current-password"
          {...register("password")}
        />
        <Input
          className={classes.input}
          label="Повторите пароль"
          type="password"
          placeholder="*******"
          autoComplete="current-password"
          {...register("password")}
        />
      </div>
      <div className={classes.actions}>
        <Checkbox label="Согласен с условиями пользования" />
        <Link className={classes.link} href="/reset">
          <Text variant="body-sm">Забыли пароль?</Text>
        </Link>
      </div>
      <Button
        className={classes.button}
        textVariant="body-sm"
        fullWidth
        size="large"
        type="submit"
      >
        Продолжить
      </Button>

      <Text className={classes.createAccount} variant="body-md">
        Есть аккаунт? <Link href="/auth/login">Войти</Link>
      </Text>
    </form>
  );
};

export default RegisterForm;
