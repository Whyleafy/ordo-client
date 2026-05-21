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
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  isValidElement,
} from "react";
import { createPortal } from "react-dom";
import classes from "./modal.module.scss";
import { Text } from "@/shared/ui";

const TRANSITION_MS = 250;

type ModalVisualState = "open" | "closed";

interface ModalContextValue {
  isOpen: boolean;
  shouldRender: boolean;
  visualState: ModalVisualState;
  setIsOpen: (open: boolean) => void;
  onContentTransitionEnd: (event: React.TransitionEvent<HTMLDivElement>) => void;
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
  const [shouldRender, setShouldRender] = useState(
    () => (isControlled ? (open ?? false) : defaultOpen)
  );
  const [visualState, setVisualState] = useState<ModalVisualState>("closed");

  const triggerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionGenRef = useRef(0);

  const clearExitTimer = () => {
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  };

  const setIsOpen = (nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };

  const finishExit = useCallback(() => {
    clearExitTimer();
    setShouldRender(false);
    setVisualState("closed");
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;

    clearExitTimer();
    const gen = ++transitionGenRef.current;

    setShouldRender(true);
    setVisualState("closed");

    const frame = requestAnimationFrame(() => {
      if (gen !== transitionGenRef.current) return;
      setVisualState("open");
    });

    return () => {
      transitionGenRef.current += 1;
      cancelAnimationFrame(frame);
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    if (isOpen || !shouldRender) return;

    const gen = ++transitionGenRef.current;

    const frame = requestAnimationFrame(() => {
      if (gen !== transitionGenRef.current) return;
      setVisualState("closed");
    });

    exitTimerRef.current = setTimeout(() => {
      if (gen !== transitionGenRef.current) return;
      finishExit();
    }, TRANSITION_MS + 50);

    return () => {
      transitionGenRef.current += 1;
      cancelAnimationFrame(frame);
      clearExitTimer();
    };
  }, [isOpen, shouldRender, finishExit]);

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

  const handleContentTransitionEnd = useCallback(
    (event: React.TransitionEvent<HTMLDivElement>) => {
      if (event.target !== event.currentTarget) return;
      if (event.propertyName !== "opacity") return;
      if (isOpen) return;

      finishExit();
    },
    [isOpen, finishExit]
  );

  const value = useMemo(
    () => ({
      isOpen,
      shouldRender,
      visualState,
      setIsOpen,
      onContentTransitionEnd: handleContentTransitionEnd,
      triggerRef,
      contentRef,
    }),
    [isOpen, shouldRender, visualState, handleContentTransitionEnd]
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
    (children.props as { onClick?: (e: MouseEvent<HTMLElement>) => void }).onClick?.(event);

    if (event.defaultPrevented) return;

    setIsOpen(!isOpen);
  };

  return cloneElement(children, {
    ref: triggerRef,
    onClick: handleClick,
    "aria-haspopup": "dialog",
    "aria-expanded": isOpen,
  } as Record<string, unknown>);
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
  onTransitionEnd,
  ...props
}: ContentProps) => {
  const { shouldRender, visualState, contentRef, onContentTransitionEnd } =
    useModalContext();

  if (!shouldRender) return null;

  return createPortal(
    <div className={classes.modalOverlay} data-state={visualState}>
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        data-state={visualState}
        className={`${classes.modal} ${className || ""}`}
        style={{
          width,
          ...style,
        }}
        onClick={(e) => e.stopPropagation()}
        onTransitionEnd={(event) => {
          onContentTransitionEnd(event);
          onTransitionEnd?.(event);
        }}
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
      <Text variant="label-md">{children}</Text>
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
