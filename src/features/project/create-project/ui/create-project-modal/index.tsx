"use client";

import React from "react";
import { Button, Modal } from "@/shared/ui";
import classes from "./index.module.scss";

interface Props {
  className?: string;
}

export const CreateProjectModal: React.FC<Props> = ({ className }) => {
  return (
    <div className={className}>
      <Modal.Root>
        <Modal.Trigger>
          <Button
            className={classes.button}
            textVariant="body-xs"
            variant="tertiary"
          >
            + Добавить проект
          </Button>
        </Modal.Trigger>

        <Modal.Content>
          <Modal.Header>
            <h2>Создание проекта</h2>
          </Modal.Header>

          <div className={classes.content}>Это вы типа проект добавили</div>

          <Modal.Footer>
            <Modal.Close>Закрыть</Modal.Close>
          </Modal.Footer>
        </Modal.Content>
      </Modal.Root>
    </div>
  );
};
