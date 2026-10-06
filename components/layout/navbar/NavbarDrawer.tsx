"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { NavItem } from "./nav-config";

type NavbarDrawerProps = {
  open: boolean;
  items: readonly NavItem[];
  onClose: () => void;
};

export function NavbarDrawer({
  open,
  items,
  onClose,
}: NavbarDrawerProps) {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLElement>(null);

  // Close on Escape
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  // Lock scroll while open
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousOverscroll = document.body.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscroll;
    };
  }, [open]);

  const handleClose = () => onClose();

  return (
    <>
      {/* Backdrop */}
      <div
        role="presentation"
        onClick={handleClose}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          handleClose();
        }}
        className={[
          "fixed inset-0 z-40",
          "bg-[var(--foreground)]/40",
          "transition-opacity duration-300",
          "motion-reduce:transition-none",
          open
            ? "pointer-events-auto cursor-pointer opacity-100"
            : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        id="main-navigation-drawer"
        aria-label="Main navigation"
        aria-hidden={!open}
        data-open={open ? "true" : "false"}
        className={[
          // Custom class handles the slide transform.
          // We removed `translate-x-*` because Tailwind v4 emits the
          // `translate` CSS property, which older mobile browsers ignore.
          "nav-drawer",

          // Position
          "fixed inset-y-0 left-0 z-50",
          "lg:left-auto lg:right-0",

          // Width
          "w-[min(91vw,560px)]",
          "sm:w-[min(86vw,600px)]",
          "lg:w-[min(42vw,620px)]",

          // Surface
          "flex flex-col",
          "bg-[var(--card)]",
          "border-r border-[var(--border)]",
          "lg:border-r-0 lg:border-l",

          // Shadow
          "shadow-[0_0_60px_rgba(24,35,30,0.12)]",

          // When closed, block pointer events so the off-screen drawer
          // can never intercept taps even if the browser reveals it.
          open ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
      >
        {/* Header */}
        <div className="shrink-0 border-b border-[var(--border)]">
          <div className="flex min-h-[88px] items-center justify-between px-7 sm:px-9 lg:px-10">
            <div>
              <h2 className="font-serif text-[1.65rem] leading-none tracking-[-0.025em] text-[var(--foreground)]">
                Our Plans
              </h2>

              <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                Explore our plans
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close navigation menu"
              tabIndex={open ? 0 : -1}
              className={[
                "group inline-flex size-11 items-center justify-center",
                "rounded-full border border-[var(--border)]",
                "text-[var(--muted-foreground)]",
                "outline-none",
                "transition-colors duration-200",
                "hover:border-[var(--primary)]",
                "hover:bg-[var(--secondary)]",
                "hover:text-[var(--primary)]",
                "focus-visible:ring-2",
                "focus-visible:ring-[var(--ring)]",
                "touch-manipulation",
              ].join(" ")}
            >
              <X
                aria-hidden="true"
                className="pointer-events-none size-[19px] transition-transform duration-200 group-hover:rotate-90"
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Insurance plans"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
          <ul className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
            {items.map((item, index) => {
              const isActive =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    tabIndex={open ? 0 : -1}
                    className={[
                      "group relative flex items-center",
                      "min-h-[92px] w-full",
                      "border-b border-[var(--border)]",
                      "px-3 py-5 sm:px-4",
                      "outline-none",
                      "transition-colors duration-200",
                      "focus-visible:bg-[var(--muted)]",
                      isActive
                        ? "bg-[var(--secondary)]"
                        : "hover:bg-[var(--muted)]",
                    ].join(" ")}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute left-0 top-1/2 h-10 w-[3px]",
                        "-translate-y-1/2 rounded-full",
                        "bg-[var(--accent)]",
                        "transition-all duration-200",
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100",
                      ].join(" ")}
                    />

                    <span
                      aria-hidden="true"
                      className={[
                        "mr-5 w-7 shrink-0",
                        "text-right text-[0.68rem]",
                        "font-medium tabular-nums",
                        isActive
                          ? "text-[var(--accent)]"
                          : "text-[var(--muted-foreground)]",
                      ].join(" ")}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={[
                          "block font-serif",
                          "text-[1.2rem] sm:text-[1.3rem]",
                          "leading-snug tracking-[-0.015em]",
                          "transition-colors duration-200",
                          isActive
                            ? "text-[var(--primary)]"
                            : "text-[var(--foreground)] group-hover:text-[var(--primary)]",
                        ].join(" ")}
                      >
                        {item.label}
                      </span>

                      {item.meta && (
                        <span className="mt-2 block text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                          {item.meta}
                        </span>
                      )}
                    </span>

                    <span
                      className={[
                        "ml-5 flex size-9 shrink-0 items-center justify-center",
                        "rounded-full border",
                        "transition-all duration-200",
                        isActive
                          ? "border-[var(--accent)] text-[var(--accent)]"
                          : "border-transparent text-[var(--muted-foreground)] group-hover:border-[var(--border)] group-hover:text-[var(--primary)]",
                      ].join(" ")}
                    >
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-[17px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.6}
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-[var(--border)] bg-[var(--background)]/50 px-7 py-6 sm:px-9 lg:px-10">
          <p className="max-w-md text-[0.76rem] leading-relaxed text-[var(--muted-foreground)]">
            Explore our available plans to view their benefits,
            coverage details and other important information.
          </p>
        </div>
      </aside>
    </>
  );
}