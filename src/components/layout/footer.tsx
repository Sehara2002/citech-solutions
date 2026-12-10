"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LEGAL_NAV, NAV } from "@/config/nav";
import { SITE, SOCIALS } from "@/config/site";

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/citech-cms-auth-26")) return null;

  return (
    <footer className="site-footer band band-ink">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <p className="annotation">CITECH SOFTWARE SOLUTIONS</p>
            <p className="display-lg mt-5">{SITE.tagline}</p>
            <Link href="/contact" className="btn btn-primary mt-8">
              Start a conversation <span aria-hidden>&rarr;</span>
            </Link>
          </div>

          <div className="footer-column">
            <p className="annotation mb-4">Pages</p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  Home
                </Link>
              </li>
              {NAV.filter((item) => item.href !== "/portfolio").map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <p className="annotation mb-4">Reach us</p>
            <ul className="space-y-2.5 text-sm text-paper/70">
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-paper">{SITE.email}</a>
              </li>
              <li>
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-paper">{SITE.phone}</a>
              </li>
              <li>{SITE.location}</li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-4">
              {Object.entries(SOCIALS).map(([key, href]) => (
                <li key={key}>
                  <a href={href} target="_blank" rel="noreferrer" className="annotation hover:text-paper">{key}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="annotation">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="annotation hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}