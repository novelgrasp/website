"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function SiteHeader() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so any navigation closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    // Lock the page behind the menu and take it out of the tab order.
    const behind = document.querySelectorAll<HTMLElement>("#main, #site-footer");
    behind.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      button.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);

    return () => {
      behind.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const current = (href: string) =>
    pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined;

  return (
    <header className="bg-page sticky top-0 z-50">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" onClick={close} className="py-2" aria-label="Novelgrasp, home">
          <Logo className="h-[1.375rem] w-auto md:h-6" priority />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="text-ui flex gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current(item.href)}
                  className="block py-2 decoration-1 underline-offset-[0.35em] hover:underline aria-[current]:underline aria-[current]:decoration-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={button}
          type="button"
          className="text-ui -mr-3 min-h-11 px-3 font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Primary"
        hidden={!open}
        className="bg-page absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain md:hidden"
      >
        <Container className="pb-8">
          <ul className="divide-rule border-ink divide-y border-y">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={current(item.href)}
                  className="aria-[current]:text-blue block py-4 text-xl font-semibold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
