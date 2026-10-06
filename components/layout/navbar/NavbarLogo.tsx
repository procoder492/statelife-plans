import Link from "next/link";

export function NavbarLogo() {
  return (
    <Link
      href="/"
      aria-label="State Life Plans home"
      className="group inline-flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]"
    >
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-sm border border-[var(--primary)] bg-[var(--primary)] text-sm font-semibold tracking-[0.08em] text-[var(--primary-foreground)] transition-colors duration-200 group-hover:bg-[var(--primary-hover)]"
      >
        SL
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.15rem] font-medium tracking-[-0.02em] text-[var(--foreground)]">
          State Life
        </span>

        <span className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
          Plans
        </span>
      </span>
    </Link>
  );
}