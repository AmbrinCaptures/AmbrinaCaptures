"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedOn(null);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        // No backdrop-filter while the menu is open: it would make the header the
        // containing block for the fixed menu and collapse it.
        open
          ? "border-b border-line bg-ink"
          : scrolled
            ? "border-b border-line bg-ink/92 backdrop-blur-md"
            : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link href="/" className="display text-[1.15rem] tracking-[-0.02em] sm:text-[1.3rem]" aria-label={`${site.name}, home`}>
          AmbrinaCaptures
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative py-2 text-[0.9375rem] transition-colors hover:text-ivory ${
                isActive(item.href) ? "text-ivory" : "text-mute"
              }`}
            >
              {item.label}
              {isActive(item.href) ? <span className="absolute inset-x-0 -bottom-0.5 h-px bg-ivory" aria-hidden="true" /> : null}
            </Link>
          ))}
          <Link href="/contact?path=project" className="btn-line min-h-11 px-5">
            Start a project
          </Link>
        </nav>

        <button
          ref={menuBtn}
          type="button"
          className="flex min-h-11 items-center gap-3 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenedOn(open ? null : pathname)}
        >
          <span className="text-[0.9375rem]">{open ? "Close" : "Menu"}</span>
          <span className="relative block h-3 w-6" aria-hidden="true">
            <span className={`absolute left-0 h-px w-6 bg-ivory transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-6 bg-ivory transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto sm:top-20 border-t border-line bg-ink md:hidden"
      >
        <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between gap-12 py-10">
          <ul className="space-y-2">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`display-lg block py-1 ${isActive(item.href) ? "text-ivory" : "text-ivory/55"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-6">
            <div className="grid gap-3">
              <Link href="/contact?path=project" className="btn-solid w-full">
                Start a project
              </Link>
              <Link href="/contact?path=session" className="btn-line w-full">
                Book a session
              </Link>
            </div>
            <p className="meta">
              {site.city}, {site.region} · {site.availability}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
