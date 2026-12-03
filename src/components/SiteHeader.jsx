import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "./Icons.jsx";

const sectionLinks = [
  { href: "#top", number: "00 / START", label: "Home" },
  { href: "#work", number: "01 / WORK", label: "Work" },
  { href: "#about", number: "02 / ABOUT", label: "About" },
  { href: "#stack", number: "03 / STACK", label: "Stack" },
  { href: "#path", number: "04 / PATH", label: "Journey" },
  { href: "#contact", number: "05 / CONTACT", label: "Contact", contact: true },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function updateNavStyle() {
      setScrolled(window.scrollY > 40);
    }

    window.addEventListener("scroll", updateNavStyle, { passive: true });
    updateNavStyle();
    return () => window.removeEventListener("scroll", updateNavStyle);
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    if (menuOpen && !menu.open) menu.showModal();
    if (!menuOpen && menu.open) menu.close();
  }, [menuOpen]);

  useEffect(() => {
    function closeOnDesktop() {
      if (window.matchMedia("(min-width: 961px)").matches) {
        menuRef.current?.close();
        setMenuOpen(false);
      }
    }

    window.addEventListener("resize", closeOnDesktop, { passive: true });
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  function closeMenu() {
    if (menuRef.current?.open) menuRef.current.close();
    setMenuOpen(false);
  }

  return (
    <>
      <div className="nav-outer">
        <nav className={`nav ${scrolled ? "solid" : ""}`} id="nav" aria-label="Main navigation">
          <a href="#top" className="brand">
            Adityapratap
          </a>
          <div className="nav-links">
            {sectionLinks.slice(1, 5).map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <a href="#contact" className="nav-cta">
            Let&apos;s talk <ArrowUpRightIcon size={11} />
          </a>
          <button
            className="burger"
            type="button"
            aria-label={menuOpen ? "Close section menu" : "Open section menu"}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </nav>
      </div>

      <dialog
        className="mobile-menu"
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        ref={menuRef}
        onClose={() => setMenuOpen(false)}
        onCancel={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="mobile-menu-panel">
          <div className="mobile-menu-head">
            <div className="mono mobile-menu-title" id="mobile-menu-title">
              <span className="dot" />
              Navigate to
            </div>
            <button
              className="mobile-menu-close"
              type="button"
              aria-label="Close section menu"
              onClick={closeMenu}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>
          <nav className="mobile-menu-grid" aria-label="Page sections">
            {sectionLinks.map((link) => (
              <a
                className={link.contact ? "menu-contact" : undefined}
                href={link.href}
                key={link.href}
                onClick={closeMenu}
              >
                <span className="menu-index">{link.number}</span>
                <span className="menu-label">{link.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
