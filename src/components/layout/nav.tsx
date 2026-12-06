"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/config/nav";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { useScrolled } from "./use-scrolled";
import { Wordmark } from "./wordmark";

export function Nav() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  // Lock the body while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname.startsWith("/citech-cms-auth-26")) {
    return null;
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-paper/88 backdrop-blur-lg shadow-[0_1px_0_var(--color-line)]"
            : "bg-paper/40 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <nav className="shell flex items-center justify-between h-16 md:h-20">
          <Wordmark />

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {NAV.map((item) => (
                <li key={item.href}>
                  <NavLink item={item} active={pathname.startsWith(item.href)} />
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="hidden lg:inline-flex btn btn-primary !py-2.5 !px-4"
            >
              Start a project
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden annotation"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>
      <MobileMenu open={open} onNavigate={() => setOpen(false)} />
    </>
  );
}