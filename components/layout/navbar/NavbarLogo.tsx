import Link from "next/link";
import Image from 'next/image';
export const NavbarLogo = () => {
  return (
    <Link
      href="/"
      aria-label="State Life Plans home"
      className="group inline-flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]"
    >
      <span
        aria-hidden="true"
        className="select-none"
      >
        <Image
          className="select-none"
          src={'/logo.jpeg'}
          alt="Picture of the logo"
          width={50}
          height={50}
        />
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