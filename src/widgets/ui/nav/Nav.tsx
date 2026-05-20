import React from "react";
import classes from "./Nav.module.scss";
import { NavItemProps } from "./model/nav.types";
import Link from "next/link";
import { NavItem } from "./ui/nav-item";

interface Props {
  routes: NavItemProps[];
}

export const Nav: React.FC<Props> = ({ routes }) => {
  return (
    <nav className={classes.nav}>
      {routes.map((route) => (
        <NavItem key={route.value} route={route} />
      ))}
    </nav>
  );
};

export default Nav;
