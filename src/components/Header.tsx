"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import ui from "@/content/ui.json";

const navLinks = ui.header.links;
const DRAWER_ID = "mobile-navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const rawPath = usePathname() ?? "/";
  const pathname = rawPath.length > 1 ? rawPath.replace(/\/$/, "") : rawPath;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // While the drawer is open: focus moves into it, Tab stays inside it, and
  // Esc closes it. On close, focus returns to the button that opened it.
  useEffect(() => {
    if (!menuOpen) {
      if (wasOpen.current) openButtonRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="glass-panel">
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <img src="/logo.svg" alt={ui.header.logoAlt} width={852} height={503} style={{ height: "30px", width: "auto" }} />
          <span className="label-md" style={{ fontSize: "1rem", color: "var(--text-strong)" }}>{ui.header.brand}</span>
        </Link>

        <nav className="label-md hidden-mobile">
          {navLinks.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className={isActive(link.href) ? "is-active" : undefined}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />

          <Link href="/contact" className="btn-primary btn-compact label-md hidden-mobile header-cta">
            {ui.header.cta}
          </Link>

          <button
            ref={openButtonRef}
            className="hamburger show-mobile"
            onClick={() => setMenuOpen(true)}
            aria-label={ui.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls={DRAWER_ID}
          >
            <span aria-hidden="true" className="material-symbols-outlined" style={{ fontSize: "1.75rem" }}>menu</span>
          </button>
        </div>
      </header>

      <div
        id={DRAWER_ID}
        className={`mobile-drawer${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
        role="dialog"
        aria-modal="true"
        aria-label={ui.header.openMenu}
      >
        <div ref={drawerRef} className="mobile-drawer-inner" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between w-full" style={{ marginBottom: "2rem" }}>
            <ThemeToggle />
            <button
              ref={closeButtonRef}
              className="hamburger"
              onClick={() => setMenuOpen(false)}
              aria-label={ui.header.closeMenu}
            >
              <span aria-hidden="true" className="material-symbols-outlined" style={{ fontSize: "1.75rem" }}>close</span>
            </button>
          </div>

          {navLinks.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className={`label-md drawer-link${isActive(link.href) ? " is-active" : ""}`}
              aria-current={isActive(link.href) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="btn-primary label-md drawer-cta"
            onClick={() => setMenuOpen(false)}
          >
            {ui.header.cta}
          </Link>
        </div>
      </div>
    </>
  );
}
