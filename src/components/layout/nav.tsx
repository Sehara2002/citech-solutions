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
        className={`site-header sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "is-scrolled"
            : ""
        }`}
      >
        <nav className="shell site-nav">
          <Wordmark />

          <div className="hidden md:flex desktop-nav-group">
            <ul className="desktop-nav-links">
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
          className="menu-toggle md:hidden"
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