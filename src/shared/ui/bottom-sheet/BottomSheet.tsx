"use client";

import { clsx } from "clsx";
import React, { useRef } from "react";
import { createPortal } from "react-dom";
import X from "../../../../public/icons/x.svg";

import useEventListener from "@/shared/hooks/use-event-listener";
import useResize from "@/shared/hooks/use-resize";

import classes from "./BottomSheet.module.scss";
import { Text } from "@/shared/ui";

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  subtitle,
  className,
  children,
}) => {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const draggingRef = useRef(false);
  const startYRef = useRef(0);
  const startTranslateRef = useRef(0);
  const currentTranslateRef = useRef(0);
  const sheetHeightRef = useRef(0);

  const setTranslateVar = (value: number) => {
    const next = Math.max(0, value);
    const height = sheetHeightRef.current || 1;
    const t = Math.min(1, next / height);
    const eased = 1 - (1 - t) * (1 - t);
    const alpha = 0.65 * eased;

    currentTranslateRef.current = next;

    sheetRef.current?.style.setProperty("--translate", String(next));
    wrapperRef.current?.style.setProperty("--overlay-alpha", String(alpha));
  };

  useResize(() => {
    if (!sheetRef.current) return;

    const height = sheetRef.current.getBoundingClientRect().height;
    sheetHeightRef.current = Math.round(height || 0);

    if (open) {
      setTranslateVar(sheetHeightRef.current);
    }
  }, [open]);

  useEventListener(
    "pointerdown",
    (e: PointerEvent) => {
      if (e.button && e.button !== 0) {
        return;
      }

      draggingRef.current = true;
      sheetRef.current?.classList.add(classes.dragging);

      startYRef.current = e.clientY;
      startTranslateRef.current =
        currentTranslateRef.current || sheetHeightRef.current || 0;

      headerRef.current?.setPointerCapture?.(e.pointerId);
    },
    headerRef.current!
  );

  useEventListener(
    "pointermove",
    (e: PointerEvent) => {
      if (!draggingRef.current) return;

      const dy = startYRef.current - e.clientY;
      const height = sheetHeightRef.current || 0;

      let next = startTranslateRef.current + dy;

      if (next > height) next = height;
      if (next < 0) next = 0;

      setTranslateVar(Math.round(next));
    },
    window
  );

  useEventListener(
    "pointerup",
    (e: PointerEvent) => {
      if (!draggingRef.current) return;

      draggingRef.current = false;
      sheetRef.current?.classList.remove(classes.dragging);
      headerRef.current?.releasePointerCapture?.(e.pointerId);

      const height = sheetHeightRef.current || 0;
      const current = currentTranslateRef.current;
      const threshold = height * 0.8;

      if (current < threshold) {
        smoothClose();
      } else {
        setTranslateVar(height);
      }
    },
    window
  );

  useEventListener(
    "pointercancel",
    (e: PointerEvent) => {
      if (!draggingRef.current) return;

      draggingRef.current = false;
      sheetRef.current?.classList.remove(classes.dragging);
      headerRef.current?.releasePointerCapture?.(e.pointerId);
    },
    window
  );

  const smoothClose = () => {
    if (!sheetRef.current) return;

    const handleTransitionEnd = (e: TransitionEvent) => {
      if (e.propertyName === "transform") {
        sheetRef.current?.removeEventListener(
          "transitionend",
          handleTransitionEnd
        );
        onClose();
      }
    };

    sheetRef.current.addEventListener("transitionend", handleTransitionEnd);
    setTranslateVar(0);
  };

  useEventListener(
    "keydown",
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        smoothClose();
      }
    },
    window
  );

  if (!open) {
    return null;
  }

  return createPortal(
    <div ref={wrapperRef} className={classes.wrapper}>
      <div
        className={clsx(classes.overlay, {
          [classes.open]: open,
        })}
        onClick={smoothClose}
      />
      <div
        ref={sheetRef}
        className={clsx(classes.sheet, className, {
          [classes.open]: open,
        })}
        onClick={(e) => e.stopPropagation()}
      >
        <div ref={headerRef} className={classes.header}>
          <div className={classes.grabber} />
        </div>
        <div className={classes.top}>
          <div className={classes.heading}>
            {title && <Text variant={"title-lg"}>{title}</Text>}
            {subtitle && (
              <Text variant={"title-sm"} className={classes.subtitle}>
                {subtitle}
              </Text>
            )}
          </div>
        </div>
        <div className={classes.content}>{children}</div>
      </div>
    </div>,
    document.body
  );
};
