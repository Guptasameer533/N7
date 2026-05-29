"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./CaseStudies.module.css";
import { useInView } from "@/hooks/useInView";

const CASES = [
  {
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    company: "Zoomerr",
    companyLetter: "Z",
    companyColor: "#374151",
  },
  {
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    company: "ArtVenue",
    companyLetter: "A",
    companyColor: "#1D4ED8",
  },
  {
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    company: "kontrastr",
    companyLetter: "K",
    companyColor: "#7C3AED",
  },
  {
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    company: "SHELLS",
    companyLetter: "S",
    companyColor: "#059669",
  },
];

function CaseImg({ small }: { small?: boolean }) {
  return (
    <div className={small ? styles.caseImgSm : styles.caseImg}>
      <Image src="/curve_img.png" alt="N7 pattern" width={600} height={400} className={styles.caseImgEl} />
    </div>
  );
}

export default function CaseStudies() {
  const [active, setActive] = useState(1);
  const { ref, visible } = useInView();

  const total = CASES.length;
  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);
  return (
    <section ref={ref} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header} data-visible={String(visible)}>
          <h2 className={styles.heading}>Our Case Studies</h2>
        </div>

        <div className={styles.carousel} data-visible={String(visible)}>
          {/* Left ghost */}
          <div className={styles.ghostCard} onClick={prev}>
            <CaseImg small />
          </div>

          {/* Center active */}
          <div className={styles.activeCard}>
            <CaseImg />
            <div className={styles.activeBody}>
              <span className={styles.cardTag}>{CASES[active].tag}</span>
              <h3 className={styles.cardTitle}>{CASES[active].title}</h3>
              <div className={styles.companyRow}>
                <div
                  className={styles.companyLogo}
                  style={{ background: CASES[active].companyColor }}
                >
                  <svg width="22" height="22" viewBox="0 0 18 18" fill="none">
                    <path d="M9 2a7 7 0 100 14A7 7 0 009 2z" fill="rgba(255,255,255,0.2)"/>
                    <text x="9" y="12.5" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
                      {CASES[active].companyLetter}
                    </text>
                  </svg>
                </div>
                <span className={styles.companyName}>{CASES[active].company}</span>
              </div>
              <button className={styles.readMoreBtn}>READ MORE</button>
            </div>
          </div>

          {/* Right partial ghost */}
          <div className={styles.ghostCardRight}>
            <CaseImg small />
            <div className={styles.ghostRightOverlay} />
          </div>
        </div>

        {/* Controls */}
        <div className={styles.controls} data-visible={String(visible)}>
          <div className={styles.navAndDots}>
            <button className={styles.navBtn} onClick={prev} aria-label="Previous case study">
              <svg width="22" height="22" viewBox="-2 0 24 18" fill="none">
                <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="6" y1="9" x2="19" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            <div className={styles.dots}>
              {CASES.map((_, i) => (
                <button
                  key={i}
                  className={i === active ? `${styles.dot} ${styles.dotActive}` : styles.dot}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            <button className={styles.navBtn} onClick={next} aria-label="Next case study">
              <svg width="22" height="22" viewBox="-4 0 24 18" fill="none">
                <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="9" x2="-1" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
          <a href="#" className={styles.viewAll}>VIEW ALL&nbsp;&nbsp;→</a>
        </div>
      </div>
    </section>
  );
}
