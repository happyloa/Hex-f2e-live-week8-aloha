"use client";

import {
  useEffect,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type RefObject,
} from "react";

type DialogRef = RefObject<HTMLDialogElement | null>;

/** Opens a modal dialog that hands the focus back to `opener` when it closes */
export function openDialog(dialog: DialogRef, opener: HTMLElement) {
  const root = document.documentElement;
  root.style.setProperty(
    "--scrollbar-width",
    window.innerWidth - root.clientWidth + "px",
  );
  // Safari does not focus a button on click
  opener.focus({ preventScroll: true });
  dialog.current?.showModal();
}

/** Closes a phone dialog when the screen grows to the tablet layout */
export function useCloseOnTablet(dialog: DialogRef) {
  useEffect(() => {
    const tablet = window.matchMedia("(min-width: 768px)");
    const close = () => dialog.current?.close();
    tablet.addEventListener("change", close);
    return () => tablet.removeEventListener("change", close);
  }, [dialog]);
}

function onBackdrop(event: MouseEvent<HTMLDialogElement>) {
  const { left, right, top, bottom } =
    event.currentTarget.getBoundingClientRect();
  return (
    event.target === event.currentTarget &&
    (event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom)
  );
}

/** Modal `<dialog>` that also closes when the backdrop is clicked */
export function Dialog(props: ComponentProps<"dialog">) {
  // A drag that starts inside and ends on the backdrop is no backdrop click
  const pressed = useRef(false);
  return (
    <dialog
      {...props}
      onPointerDown={(event) => {
        pressed.current = onBackdrop(event);
      }}
      onClick={(event) => {
        if (pressed.current && onBackdrop(event)) event.currentTarget.close();
      }}
    />
  );
}
