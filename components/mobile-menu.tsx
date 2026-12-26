"use client";

import { useRef } from "react";
import { Dialog, openDialog, useCloseOnTablet } from "./dialog";
import { Icon } from "./icon";

export function MobileMenu({ member }: { member: boolean }) {
  const menu = useRef<HTMLDialogElement>(null);
  useCloseOnTablet(menu);
  return (
    <div className="md:hidden">
      <button
        type="button"
        className="menu-toggle"
        aria-haspopup="dialog"
        aria-label="Open navigation"
        onClick={(event) => openDialog(menu, event.currentTarget)}
      >
        <Icon name="menu" />
      </button>
      <Dialog ref={menu} className="menu-dialog" aria-label="Navigation">
        <button
          type="button"
          className="menu-toggle"
          aria-label="Close navigation"
          onClick={() => menu.current?.close()}
        >
          <Icon name="close" />
        </button>
        <nav aria-label="Mobile navigation">
          <a href="/">Homepage</a>
          <a href="/results">Find hotels</a>
          {member ? (
            <a href="/member">My Bookings</a>
          ) : (
            <a href="/info/sign-up">Sign up</a>
          )}
          <a href="/info/language">English</a>
        </nav>
      </Dialog>
    </div>
  );
}
