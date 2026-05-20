import { LoginForm } from "@/features/auth/login";
import { NextPage } from "next";
import { Text } from "@/shared/ui";
import classes from "./page.module.scss";

const LoginPage: NextPage = () => (
  <div className={classes.loginPage}>
    <div className={classes.text}>
      <Text variant="display-md">Вход в аккаунт</Text>
      <Text className={classes.note} variant="headline-xs">
        Пожалуйста, войдите чтобы продолжить
      </Text>
    </div>
    <LoginForm />
  </div>
);

export default LoginPage;
