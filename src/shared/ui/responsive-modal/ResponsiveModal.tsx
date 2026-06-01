import { ReactNode } from "react";
import { useMedia } from "react-use";
import { Modal } from "../modal";
import { BottomSheet } from "../bottom-sheet";

interface ResponsiveModalProps {
  className?: string;
  children?: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ResponsiveModal = ({
  className,
  children,
  open,
  onOpenChange,
}: ResponsiveModalProps) => {
  const isDesktop = useMedia("(min-width: 1024px)", true);
  if (isDesktop) {
    return (
      <Modal.Root open={open} onOpenChange={onOpenChange}>
        <Modal.Content>{children}</Modal.Content>
      </Modal.Root>
    );
  }

  return (
    <BottomSheet open={open} onClose={() => onOpenChange(false)}>
      {children}
    </BottomSheet>
  );
};
