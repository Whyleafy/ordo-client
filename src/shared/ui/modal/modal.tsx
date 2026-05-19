"use client";

import {
  cloneElement,
  createContext,
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactElement,
  ReactNode,
  RefObject,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  isValidElement,
} from "react";
import { createPortal } from "react-dom";
import classes from "./modal.module.scss";

interface ModalContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  triggerRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
}

const ModalContext = createContext<ModalContextValue | null>(null);

const useModalContext = () => {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("Modal components must be used inside Modal.Root");
  }

  return context;
};

interface RootProps {
  children: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Root = ({
  children,
  className,
  open,
  defaultOpen = false,
  onOpenChange,
}: RootProps) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const triggerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const setIsOpen = (nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: globalThis.MouseEvent) => {
      const target = event.target as Node;

      if (
        contentRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }

      setIsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const value = useMemo(
    () => ({
      isOpen,
      setIsOpen,
      triggerRef,
      contentRef,
    }),
    [isOpen]
  );

  return (
    <ModalContext.Provider value={value}>
      <div className={className}>{children}</div>
    </ModalContext.Provider>
  );
};

interface TriggerProps {
  children: ReactElement;
}

const Trigger = ({ children }: TriggerProps) => {
  const { isOpen, setIsOpen, triggerRef } = useModalContext();

  if (!isValidElement(children)) {
    return null;
  }

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    children.props.onClick?.(event);

    if (event.defaultPrevented) return;

    setIsOpen(!isOpen);
  };

  return cloneElement(children, {
    ref: triggerRef,
    onClick: handleClick,
    "aria-haspopup": "dialog",
    "aria-expanded": isOpen,
  });
};

interface ContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  width?: CSSProperties["width"];
}

const Content = ({
  children,
  className,
  width,
  style,
  ...props
}: ContentProps) => {
  const { isOpen, contentRef } = useModalContext();

  if (!isOpen) return null;

  return createPortal(
    <div className={classes.modalOverlay}>
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        data-state={isOpen ? "open" : "closed"}
        className={`${classes.modal} ${className || ""}`}
        style={{
          width,
          ...style,
        }}
        onClick={(e) => e.stopPropagation()}
        {...props}
      >
        {children}
      </div>
    </div>,
    document.body
  );
};

interface HeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const Header = ({ children, className, ...props }: HeaderProps) => {
  return (
    <div className={`${classes.header} ${className || ""}`} {...props}>
      {children}
      <Close />
    </div>
  );
};

interface CloseProps extends HTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
}

const Close = ({
  children = "✕",
  className,
  onClick,
  ...props
}: CloseProps) => {
  const { setIsOpen } = useModalContext();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);

    if (event.defaultPrevented) return;

    setIsOpen(false);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${classes.closeButton} ${className || ""}`}
      aria-label="Close modal"
      {...props}
    >
      {children}
    </button>
  );
};

interface FooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

const Footer = ({ children, className, ...props }: FooterProps) => {
  return (
    <div className={`${classes.footer} ${className || ""}`} {...props}>
      {children}
    </div>
  );
};

export const Modal = {
  Root,
  Trigger,
  Content,
  Header,
  Footer,
  Close,
};
