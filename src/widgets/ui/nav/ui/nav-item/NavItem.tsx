"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Text } from "@/shared/ui";

import classes from "./NavItem.module.scss";
import { NavItemProps } from "../../model/nav.types";
import { FC } from "react";

interface MenuItemProps {
  className?: string;
  route: NavItemProps;
}

const NavItem: FC<MenuItemProps> = ({ route }) => {
  const pathname = usePathname();

  return (
    <Link
      href={route.link}
      className={clsx(classes.route, {
        [classes.activeLink as string]: pathname === route.link,
      })}
    >
      <Text variant={pathname === route.link ? "label-md" : "body-lg"}>
        {route.value}
      </Text>
    </Link>
  );
};

export default NavItem;
