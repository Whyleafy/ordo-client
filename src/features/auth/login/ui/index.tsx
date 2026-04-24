"use client";

import { JSX, useState } from "react";
import classes from "./index.module.scss";
import { Button, Checkbox, Input } from "@/shared/ui";
import { useLogin } from "../model/use-login";
import { SubmitHandler, useForm } from "react-hook-form";
import Link from "next/link";
import { Text } from "@/shared/ui";
import Email from "../../../../../public/icons/mail.svg";
import Lock from "../../../../../public/icons/lock.svg";
import LoginIcon from "../../../../../public/icons/login-icon.svg";

const LoginForm = (): JSX.Element => {
  const [agree, setAgree] = useState(false);
  const { register, handleSubmit, reset } = useForm({
    mode: "onChange",
  });
  console.log(agree);

  const { mutate, isPending } = useLogin();

  const onSubmit: SubmitHandler = (data: any) => {
    mutate(data);
    console.log(data);
  };
  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={classes.inputs}>
        <Input
          required={true}
          className={classes.input}
          startContent={<Email />}
          label="Почта"
          type="email"
          placeholder="ivan@email.com"
          autoComplete="email"
          {...register("email")}
        />
        <Input
          className={classes.input}
          label="Пароль"
          startContent={<Lock />}
          type="password"
          placeholder="*******"
          autoComplete="current-password"
          {...register("password")}
        />
      </div>
      <div className={classes.actions}>
        <Checkbox label="Сохранить вход" onClick={() => setAgree(!agree)} />
        <Link className={classes.link} href="/reset">
          <Text variant="body-sm">Забыли пароль?</Text>
        </Link>
      </div>
      <Button
        className={classes.button}
        textVariant="body-sm"
        disabled={!agree}
        fullWidth
        size="large"
        type="submit"
      >
        <LoginIcon />
        Продолжить
      </Button>

      <Text className={classes.createAccount} variant="body-md">
        Нужен аккаунт? <Link href="register">Создать</Link>
      </Text>
    </form>
  );
};

export default LoginForm;
