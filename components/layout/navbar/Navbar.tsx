"use client";

import { useCallback, useState } from "react";
import { NavbarDrawer } from "./NavbarDrawer";
import { NavbarLogo } from "./NavbarLogo";
import { NavbarToggle } from "./NavbarToggle";
import { createPlanNavigation, type NavItem } from "./nav-config";

type NavbarProps = {
  plans: readonly {
    id: string;
    code: string;
    name: string;
    active: boolean;
  }[];
};

export function Navbar({ plans }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const closeDrawer = useCallback(() => {
    setOpen(false);
  }, []);

  const toggleDrawer = useCallback(() => {
    setOpen((current) => !current);
  }, []);

  const navigation: NavItem[] = createPlanNavigation(plans);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[var(--border)]/80 bg-[var(--background)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <NavbarLogo />
          <NavbarToggle open={open} onClick={toggleDrawer} />
        </div>
      </header>

      <NavbarDrawer
        open={open}
        items={navigation}
        onClose={closeDrawer}
      />
    </>
  );
}