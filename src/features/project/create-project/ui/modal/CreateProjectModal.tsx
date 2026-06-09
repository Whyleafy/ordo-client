"use client";

import clsx from "clsx";
import { ReactNode, useState } from "react";
import { Button, Modal, TextVariant } from "@/shared/ui";
import classes from "./CreateProjectModal.module.scss";
import { CreateProjectForm } from "./CreateProjectForm";

interface CreateProjectModalProps {
  className?: string;
  children?: ReactNode;
  buttonVariant?:
    | "tertiary"
    | "primary"
    | "secondary"
    | "neutral"
    | "neutral-text";
  buttonTextVariant?: TextVariant;
  wsId: string;
}

export const CreateProjectModal = ({
  className,
  children,
  buttonTextVariant,
  buttonVariant = "tertiary",
  wsId,
}: CreateProjectModalProps) => {
  const [open, setIsOpen] = useState<boolean>(false);

  return (
    <Modal.Root open={open} onOpenChange={setIsOpen}>
      <Modal.Trigger>
        <Button
          className={clsx(classes.button, className)}
          textVariant={buttonTextVariant}
          variant={buttonVariant}
        >
          {children}
        </Button>
      </Modal.Trigger>

      <Modal.Content>
        <Modal.Header>Создайте проект</Modal.Header>
        <CreateProjectForm onSuccess={() => setIsOpen(false)} wsId={wsId} />
      </Modal.Content>
    </Modal.Root>
  );
};
