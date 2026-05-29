"use client";
import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { label: "SOLUTIONS", hasDropdown: true },
  { label: "RESOURCES", hasDropdown: true },
  { label: "ABOUT US", hasDropdown: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className={styles.wrapper}>
        <nav
          className={styles.nav}
          data-scrolled={String(scrolled)}
        >
          {/* Logo */}
          <a href="#" className={styles.logo}>N7</a>

          {/* Desktop nav links */}
          <div className={styles.links}>
            {NAV_LINKS.map((link) => (
              <button key={link.label} className={styles.navBtn}>
                {link.label}
                {link.hasDropdown && (
                  <svg width="8" height="5" viewBox="0 0 8 5" fill="none">
                    <path d="M1 1L4 4L7 1" stroke="#E9F4F9" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className={styles.ctaBtnWrapper}>
            <button className={styles.ctaBtn}>REQUEST DEMO</button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className={styles.bar} data-open={String(mobileOpen)} data-bar="top" />
            <span className={styles.bar} data-open={String(mobileOpen)} data-bar="mid" />
            <span className={styles.bar} data-open={String(mobileOpen)} data-bar="bot" />
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((link) => (
            <button key={link.label} className={styles.mobileLinkBtn}>
              {link.label}
            </button>
          ))}
          <button className={styles.mobileCtaBtn}>REQUEST DEMO</button>
        </div>
      )}
    </>
  );
}
