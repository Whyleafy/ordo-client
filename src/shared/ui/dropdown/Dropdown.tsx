"use client";

import clsx from "clsx";
import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import classes from "./Dropdown.module.scss";

import type {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  MouseEvent as ReactMouseEvent,
  ReactNode,
  RefObject,
} from "react";

interface DropdownContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);

const useDropdownContext = () => {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error("Dropdown components must be wrapped in Dropdown.Root");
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
  const triggerRef = useRef<HTMLButtonElement>(null);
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
    <div className={className}>
      <DropdownContext.Provider value={value}>
        {children}
      </DropdownContext.Provider>
    </div>
  );
};

interface TriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

const Trigger = ({ children, className, onClick, ...props }: TriggerProps) => {
  const { isOpen, setIsOpen, triggerRef } = useDropdownContext();

  const handleClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    setIsOpen(!isOpen);
  };

  return (
    <button
      type="button"
      ref={triggerRef}
      className={clsx(classes.trigger, className)}
      onClick={handleClick}
      aria-haspopup="menu"
      aria-expanded={isOpen}
      {...props}
    >
      {children}
    </button>
  );
};

interface ContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  topOffset?: number;
  width?: CSSProperties["width"];
  sideOffset?: number;
}

const Content = ({
  children,
  className,
  width,
  topOffset,
  style,
  sideOffset = 8,
  ...props
}: ContentProps) => {
  const { isOpen, contentRef, triggerRef } = useDropdownContext();
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!isOpen || !triggerRef.current) return;

    const updatePosition = () => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();

      setPosition({
        top: rect.bottom,
        left: rect.right + sideOffset,
      });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen, sideOffset, triggerRef]);

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={contentRef}
      className={clsx(classes.dropdown, className)}
      style={{
        width,
        top: topOffset ? position.top + topOffset : position.top,
        left: position.left,
        ...style,
      }}
      role="menu"
      data-state={isOpen ? "open" : "closed"}
      {...props}
    >
      {children}
    </div>,
    document.body
  );
};

interface ItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  closeOnSelect?: boolean;
}

const Item = ({
  children,
  className,
  closeOnSelect = true,
  onClick,
  ...props
}: ItemProps) => {
  const { setIsOpen } = useDropdownContext();

  const handleClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (closeOnSelect) {
      setIsOpen(false);
    }
  };

  return (
    <button
      type="button"
      role="menuitem"
      className={clsx(classes.item, className)}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
};

interface LinkItemProps extends HTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  href: string;
  closeOnSelect?: boolean;
}

const LinkItem = ({
  children,
  className,
  href,
  closeOnSelect = true,
  onClick,
  ...props
}: LinkItemProps) => {
  const { setIsOpen } = useDropdownContext();

  const handleClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented && closeOnSelect) {
      setIsOpen(false);
    }
  };

  return (
    <Link
      href={href}
      role="menuitem"
      className={clsx(classes.item, className)}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
};

export const Dropdown = {
  Root,
  Trigger,
  Content,
  Item,
  LinkItem,
};
