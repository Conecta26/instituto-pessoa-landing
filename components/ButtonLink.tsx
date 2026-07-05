import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = ""
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-navy text-white border-navy hover:bg-navy-2 hover:border-navy-2 focus-visible:outline-navy",
    secondary:
      "bg-transparent text-navy border-navy/25 hover:border-navy hover:bg-white focus-visible:outline-navy",
    light:
      "bg-white text-navy border-white hover:bg-mist hover:border-mist focus-visible:outline-white"
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border px-6 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
