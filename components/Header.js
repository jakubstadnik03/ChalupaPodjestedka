"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Na úvodní stránce leží hlavička průhledně přes fotky, dokud se nezačne scrollovat.
  const home = pathname === "/";
  const overlay = home && !scrolled && !open;

  return (
    <header className={`header${home ? " header-home" : ""}${overlay ? " header-overlay" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Chalupa Podještědka – úvod">
          <img src="/logo-podjestedka.png" width="333" height="261" alt="Chalupa Podještědka" />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="hlavni-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle-bars" aria-hidden="true" />
          Menu
        </button>
        <nav id="hlavni-menu" className={open ? "nav is-open" : "nav"} aria-label="Hlavní menu">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/cenik-a-terminy#poptavka" className="btn btn-primary nav-cta">
            Poptat termín
          </Link>
        </nav>
      </div>
    </header>
  );
}
