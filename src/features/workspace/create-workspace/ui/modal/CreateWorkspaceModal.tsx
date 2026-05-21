"use client";

import { useState } from "react";

import { Button, Modal } from "@/shared/ui";

import CreateWorkspaceForm from "./CreateWorkspaceForm";
import classes from "./CreateWorkspaceModal.module.scss";

type CreateWorkspaceModalProps = {
  className?: string;
};

export const CreateWorkspaceModal = ({
  className,
}: CreateWorkspaceModalProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Modal.Root
      className={className}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <Modal.Trigger>
        <Button textVariant="body-sm" size="medium">
          + Создать рабочую область
        </Button>
      </Modal.Trigger>

      <Modal.Content className={classes.content}>
        <Modal.Header>Создать новую рабочую область</Modal.Header>
        <CreateWorkspaceForm onSuccess={() => setIsOpen(false)} />
      </Modal.Content>
    </Modal.Root>
  );
};

export default CreateWorkspaceModal;
