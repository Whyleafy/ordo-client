"use client";

import clsx from "clsx";
import Link from "next/link";
import { Fragment } from "react";

import { Text } from "@/shared/ui";

import ArrowRightSlim from "../../../../public/icons/arrow-right-slim.svg";
import classes from "./Breadcrumbs.module.scss";

import type { BreadcrumbItem } from "./useBreadcrumbItems";

export type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  className?: string;
};

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      className={clsx(classes.breadcrumbs, className)}
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const isLink = Boolean(item.href) && !isLast;

        return (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 && (
              <span className={classes.separator} aria-hidden>
                <ArrowRightSlim />
              </span>
            )}
            <span className={classes.item}>
              {isLast ? (
                <Text variant="body-xs" as="span" className={classes.current}>
                  {item.label}
                </Text>
              ) : isLink ? (
                <Link href={item.href!} className={classes.link}>
                  <Text variant="body-xs" as="span">
                    {item.label}
                  </Text>
                </Link>
              ) : (
                <Text variant="body-xs" as="span" className={classes.plain}>
                  {item.label}
                </Text>
              )}
            </span>
          </Fragment>
        );
      })}
    </nav>
  );
}
