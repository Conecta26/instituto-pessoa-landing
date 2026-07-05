"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { contact, navItems } from "@/data/content";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition duration-300 ${
        scrolled
          ? "border-navy/10 bg-porcelain/92 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-porcelain/74 backdrop-blur-md"
      }`}
    >
      <nav
        className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between px-5 lg:px-8"
        aria-label="Navegação principal"
      >
        <Link href="#inicio" className="flex items-center gap-3" aria-label="Instituto Pessoa">
          <Image
            src="/images/simbolo.png"
            alt=""
            width={42}
            height={42}
            className="h-10 w-10 object-contain"
            priority
          />
          <span className="leading-none">
            <span className="block font-serif text-2xl font-semibold text-navy">Instituto</span>
            <span className="-mt-1 block text-xl font-bold uppercase tracking-wide text-navy">
              Pessoa
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-navy/76 transition hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link
            href={contact.whatsappUrl}
            className="rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-2"
            target="_blank"
            rel="noreferrer"
          >
            Fale com o Instituto
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-navy lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-5 bg-current transition ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-0.5 w-5 bg-current transition ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      <div
        className={`grid overflow-hidden border-t border-navy/10 bg-porcelain transition-all duration-300 lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-3 text-base font-semibold text-navy"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 rounded-full bg-navy px-5 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Fale com o Instituto
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
