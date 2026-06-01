"use client";

import { useState } from "react";

import { Button, Modal } from "@/shared/ui";

import CreateWorkspaceForm from "./CreateWorkspaceForm";
import classes from "./CreateWorkspaceModal.module.scss";
import { ResponsiveModal } from "@/shared/ui/responsive-modal/ResponsiveModal";

type CreateWorkspaceModalProps = {
  className?: string;
};

export const CreateWorkspaceModal = ({
  className,
}: CreateWorkspaceModalProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        textVariant="body-sm"
        size="medium"
      >
        + Создать рабочую область
      </Button>
      <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
        <CreateWorkspaceForm onSuccess={() => setIsOpen(false)} />
      </ResponsiveModal>
    </div>
  );
};
