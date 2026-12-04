"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/nav";

const Chevron = () => (
  <svg className="ic-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
  </svg>
);

const isDesktop = () => window.matchMedia("(min-width: 1100px)").matches;

export default function Header() {
  const pathname = usePathname();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  // Close menus on route change.
  useEffect(() => {
    setOpenIndex(null);
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.classList.toggle("ic-menu-open", mobileOpen);
    return () => document.body.classList.remove("ic-menu-open");
  }, [mobileOpen]);

  // Click outside / Escape closes dropdowns.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".ic-nav-item")) setOpenIndex(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/5 bg-white/90 backdrop-blur-md">
      <div className="ic-header-wrap" ref={wrapRef}>
        <div className="ic-header-inner mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="ic-logo-link" style={{ textDecoration: "none" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/images/ilahia-full-logo.png" alt="Ilahia College of Arts and Science" className="h-12 md:h-14 w-auto object-contain" />
          </Link>

          <nav className="ic-nav">
            {navItems.map((item, i) =>
              item.children ? (
                <div
                  key={item.label}
                  className={`ic-nav-item${openIndex === i ? " open" : ""}`}
                  onMouseEnter={() => {
                    if (isDesktop()) {
                      cancelClose();
                      setOpenIndex(i);
                    }
                  }}
                  onMouseLeave={() => {
                    // Small delay so the cursor can cross the gap between button and panel.
                    if (isDesktop()) {
                      cancelClose();
                      closeTimer.current = setTimeout(() => setOpenIndex((cur) => (cur === i ? null : cur)), 250);
                    }
                  }}
                >
                  <button
                    type="button"
                    className={`ic-nav-link${isActive(item.href) ? " is-active" : ""}`}
                    aria-haspopup="true"
                    aria-expanded={openIndex === i}
                    onClick={(e) => {
                      e.preventDefault();
                      cancelClose();
                      setOpenIndex(openIndex === i ? null : i);
                    }}
                  >
                    {item.label}
                    <Chevron />
                  </button>
                  <div className="ic-mega-panel">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href}>
                        {c.label}
                      </Link>
                    ))}
                    <div className="ic-panel-viewall">
                      <Link href={item.href}>View {item.label} overview →</Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.label} href={item.href} className={`ic-nav-link${isActive(item.href) ? " is-active" : ""}`} style={{ textDecoration: "none" }}>
                  {item.label}
                </Link>
              )
            )}
            <Link
              href="/contact"
              className="ic-neon-btn ic-apply-btn"
              style={{ textDecoration: "none" }}
            >
              Apply Now
            </Link>
          </nav>

          <button
            type="button"
            className="ic-burger p-2 text-stone-700"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <div className="border-t border-black/5 bg-white ic-mobile-nav" hidden={!mobileOpen}>
          {navItems.map((item) =>
            item.children ? (
              <details key={item.label}>
                <summary>
                  {item.label}
                  <svg className="ic-summary-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className="ic-mobile-sub">
                  <Link href={item.href}>{item.label} Overview</Link>
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link key={item.label} href={item.href} className="ic-mobile-link">
                {item.label}
              </Link>
            )
          )}
          <div style={{ padding: "14px 12px" }}>
            <Link
              href="/contact"
              className="ic-neon-btn"
              style={{ display: "block", textAlign: "center", borderRadius: 999, background: "#1e3a5f", color: "#fff", fontSize: "0.8rem", fontWeight: 600, padding: 12, textDecoration: "none" }}
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
