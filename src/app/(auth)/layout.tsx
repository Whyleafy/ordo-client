import classes from "./layout.module.scss";
import Logo from "../../../public/icons/logo.svg";

import type { ReactNode } from "react";

type AuthLayoutProps = {
  children: ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className={classes.wrapper}>
      <div className={classes.leftSide}>
        <div className={classes.logo}>
          <Logo />
        </div>
        <div className={classes.formWrapper}>{children}</div>
      </div>
      <div className={classes.rightSide}></div>
    </div>
  );
}
