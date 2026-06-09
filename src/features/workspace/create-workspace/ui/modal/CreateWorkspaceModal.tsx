"use client";

import { ReactNode, useState } from "react";

import { Button, Modal } from "@/shared/ui";

import CreateWorkspaceForm from "./CreateWorkspaceForm";
import classes from "./CreateWorkspaceModal.module.scss";
import { ResponsiveModal } from "@/shared/ui/responsive-modal/ResponsiveModal";

type CreateWorkspaceModalProps = {
  children: ReactNode;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};

export const CreateWorkspaceModal = ({
  children,
  leadingIcon,
  trailingIcon,
}: CreateWorkspaceModalProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
        onClick={() => setIsOpen(!isOpen)}
        textVariant="body-sm"
        size="medium"
      >
        {children}
      </Button>
      <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
        <CreateWorkspaceForm onSuccess={() => setIsOpen(false)} />
      </ResponsiveModal>
    </div>
  );
};
