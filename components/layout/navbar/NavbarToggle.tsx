"use client";

import { Menu, X } from "lucide-react";

type NavbarToggleProps = {
  open: boolean;
  onClick: () => void;
};

export function NavbarToggle({ open, onClick }: NavbarToggleProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      aria-controls="main-navigation-drawer"
      className="group inline-flex size-11 touch-manipulation items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] outline-none transition-colors duration-200 hover:border-[var(--primary)] hover:bg-[var(--secondary)] focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
    >
      {open ? (
        <X
          aria-hidden="true"
          className="pointer-events-none size-[19px] transition-transform duration-200 group-hover:rotate-90"
          strokeWidth={1.7}
        />
      ) : (
        <Menu
          aria-hidden="true"
          className="pointer-events-none size-[19px]"
          strokeWidth={1.7}
        />
      )}
    </button>
  );
}