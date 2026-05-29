"use client";
import React from "react";
import Image from "next/image";
import Button from "../ui/Button";
import styles from "./Hero.module.css";

const TRUSTED = [
  {
    name: "SHELLS",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="9" cy="9" r="4.5" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="9" cy="9" r="1.5" fill="currentColor"/>
      </svg>
    ),
  },

  {
    name: "SmartFinder",
    icon: (
      <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
        <path d="M8 1L15 5.5V12.5L8 17L1 12.5V5.5L8 1Z" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },

  {
    name: "Zoomerr",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M5 13L13 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 5h8v8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
  },

  {
    name: "ArtVenue",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M2 2h6v6H2zM10 2h6v6h-6zM2 10h6v6H2zM10 10h6v6h-6z" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },

  {
    name: "kontrastr",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M9 1v16" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M9 1a8 8 0 010 16z" fill="currentColor" fillOpacity="0.35"/>
      </svg>
    ),
  },
  
  {
    name: "WAVESMARATHON",
    icon: (
      <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
        <rect x="0" y="10" width="3.5" height="8" fill="currentColor" fillOpacity="0.7"/>
        <rect x="4.5" y="7" width="3.5" height="11" fill="currentColor" fillOpacity="0.7"/>
        <rect x="9" y="4" width="3.5" height="14" fill="currentColor" fillOpacity="0.7"/>
        <rect x="13.5" y="1" width="3.5" height="17" fill="currentColor" fillOpacity="0.7"/>
        <rect x="18" y="5" width="3.5" height="13" fill="currentColor" fillOpacity="0.7"/>
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.glow} />

      <div className={styles.grid}>
        {/* ── Left ── */}
        <div className={styles.left}>
          <h1 className={styles.headline}>
            The new foundation<br />of modern banking
          </h1>
          <p className={styles.subtitle}>
            We drive innovation and growth, provide seamless<br />
            customer experience and operational excellence
          </p>
          <div className={styles.ctas}>
            <Button variant="gradient" size="lg">REQUEST DEMO</Button>
          </div>
        </div>

        {/* ── Right: Banking UI mockup ── */}
        <div className={styles.right}>
          <div className={styles.heroGlow} />
          <Image src="/hero_sec2.png" alt="Banking app" width={700} height={600} className={styles.heroImg} priority />
        </div>
      </div>

      {/* ── Trusted By ── */}
      <div className={styles.trustedBar}>
        <div className={styles.trustedInner}>
          <span className={styles.trustedLabel}>Trusted By:</span>
          <div className={styles.logoRow}>
            {TRUSTED.map((t) => (
              <div key={t.name} className={styles.logoItem}>
                <span className={styles.logoIcon}>{t.icon}</span>
                <span className={styles.logoName}>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
