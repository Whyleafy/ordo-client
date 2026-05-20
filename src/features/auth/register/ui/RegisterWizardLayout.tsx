"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";

import { Text } from "@/shared/ui";

import classes from "./RegisterWizard.module.scss";

const STEP_ROUTES = [
  "/auth/register/step-1",
  "/auth/register/step-2",
  "/auth/register/step-3",
] as const;

const getStepFromPathname = (pathname: string): number => {
  const index = STEP_ROUTES.findIndex((route) => pathname.endsWith(route));
  return index === -1 ? 1 : index + 1;
};

type RegisterWizardLayoutProps = {
  children: ReactNode;
};

export const RegisterWizardLayout = ({
  children,
}: RegisterWizardLayoutProps) => {
  const pathname = usePathname();
  const currentStep = getStepFromPathname(pathname);
  const progress = (currentStep / STEP_ROUTES.length) * 100;

  return (
    <div className={classes.wizard}>
      <div className={classes.header}>
        <Text variant="display-md">Добро пожаловать в Ordo</Text>
        <Text className={classes.note} variant="headline-xs">
          Пожалуйста, заполните поля чтобы продолжить
        </Text>
      </div>

      <div className={classes.progress}>
        <div className={classes.progressTrack}>
          <div
            className={classes.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
        <Text className={classes.progressLabel} variant="body-sm">
          Шаг {currentStep} из {STEP_ROUTES.length}
        </Text>
      </div>

      {children}
    </div>
  );
};
