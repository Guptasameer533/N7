"use client";

import React from "react";
import styles from "./Footer.module.css";

const OFFICES = [
  {
    city: "London",
    address:
      "Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.",
  },
  {
    city: "Dubai",
    address:
      "Linktia Infosystems Ltd – CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates",
  },
  {
    city: "London",
    address:
      "Linktia Infosystems Ltd – CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India",
  },
];

const NAV_COLS = [
  {
    title: "Solutions",
    links: [
      "Core Banking CB7",
      "Digital Banking N7",
      "Open Banking",
      "Loan Origination System",
      "Loan Management System",
      "Digital Transformation",
    ],
  },
  {
    title: "N7 Banking",
    links: [
      "About Us",
      "Solutions",
      "Contact",
      "Company",
      "Careers",
      "Insights",
      "Core Team",
      "Brand Center",
    ],
  },
  {
    title: "Our Socials",
    links: ["LinkedIn", "X"],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>

        {/* ── Main grid: logo left | addresses + links right ── */}
        <div className={styles.main}>

          {/* Logo — spans both right-side rows */}
          <div className={styles.logoBlock}>
            <span className={styles.logo}>N7</span>
          </div>

          {/* Right side */}
          <div className={styles.rightBlock}>

            {/* Row 1: office addresses */}
            <div className={styles.officesRow}>
              {OFFICES.map((o, i) => (
                <div key={i} className={styles.officeCol}>
                  <p className={styles.officeCity}>{o.city}</p>
                  <p className={styles.officeAddress}>{o.address}</p>
                </div>
              ))}
            </div>

            {/* Divider between addresses and links */}
            <div className={styles.midDivider} />

            {/* Row 2: nav columns */}
            <div className={styles.navRow}>
              {NAV_COLS.map(col => (
                <div key={col.title} className={styles.navCol}>
                  <p className={styles.colTitle}>{col.title}</p>
                  <div className={styles.links}>
                    {col.links.map(link => (
                      <a key={link} href="#" className={styles.link}>
                        <span>{link}</span>
                        <span className={styles.arrow}>→</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* ── Copyright strip ── */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            Copyright © 2022 by Linktia Infosystems Limited &mdash; [CB7 and N7 as Commercial Brand]
            &mdash; [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
          </p>
        </div>

      </div>
    </footer>
  );
}
