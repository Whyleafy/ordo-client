import React from "react";
import classes from "./index.module.scss";
import Logo from "../../../../public/icons/logo.svg";
import Nav from "../nav";
import { Text } from "@/shared/ui";
import Link from "next/link";

interface Props {
  className?: string;
}

const routes = [
  {
    link: "/",
    value: "Главная",
  },
  {
    link: "/about-us",
    value: "О Нас",
  },
  {
    link: "/contacts",
    value: "Контакты",
  },
  {
    link: "/prices",
    value: "Цены",
  },
];

const Header: React.FC<Props> = ({ className }) => {
  return (
    <header className={classes.header}>
      <div className={classes.menu}>
        <Link href="/">
          <Logo />
        </Link>
        <Nav routes={routes} />
      </div>

      <div className={classes.buttons}>
        <Link href="/auth/register" className={classes.register}>
          <Text variant="title-2xs">Зарегистрироваться</Text>
        </Link>
        <Link href="/auth/login" className={classes.login}>
          <Text variant="title-2xs">Войти</Text>
        </Link>
      </div>
    </header>
  );
};

export default Header;
