import RegisterForm from "@/features/auth/register/ui";
import { Text } from "@/shared/ui";
import classes from "./page.module.scss";

import type { NextPage } from "next";

const RegisterPage: NextPage = () => (
  <div>
    <div className={classes.registerPage}>
      <div className={classes.text}>
        <Text variant="display-md">Добро пожаловать в Ordo</Text>
        <Text className={classes.note} variant="headline-xs">
          Пожалуйста, заполните поля чтобы продолжить
        </Text>
      </div>
      <RegisterForm />
    </div>
  </div>
);

export default RegisterPage;
