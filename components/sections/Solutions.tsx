"use client";
import React from "react";
import Button from "../ui/Button";
import styles from "./Solutions.module.css";
import { useInView } from "@/hooks/useInView";

const SOLUTIONS = [
  {
    id: "cb7",
    title: "Core Banking CB7",
    desc: "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
    nbfc: false,
    icon: (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        <path d="M23 8C23 8 14 14 14 23C14 32 23 38 23 38" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M23 8C23 8 32 14 32 23C32 32 23 38 23 38" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M8 23C8 23 14 14 23 14C32 14 38 23 38 23" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M8 23C8 23 14 32 23 32C32 32 38 23 38 23" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },

  {
    id: "n7",
    title: "Digital Banking N7",
    desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    nbfc: false,
    icon: (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        <path d="M23 8L38 23L23 38L8 23L23 8Z" stroke="white" strokeWidth="1.4"/>
        <path d="M8 23L23 8M23 38L38 23" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="23" cy="23" r="5" stroke="white" strokeWidth="1.2"/>
      </svg>
    ),
  },

  {
    id: "open",
    title: "Open Banking",
    desc: "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
    nbfc: false,
    icon: (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        <ellipse cx="23" cy="23" rx="14" ry="6" stroke="white" strokeWidth="1.4"/>
        <ellipse cx="23" cy="23" rx="14" ry="6" stroke="white" strokeWidth="1.4" transform="rotate(60 23 23)"/>
        <ellipse cx="23" cy="23" rx="14" ry="6" stroke="white" strokeWidth="1.4" transform="rotate(120 23 23)"/>
        <circle cx="23" cy="23" r="2.5" fill="white"/>
      </svg>
    ),
  },

  {
    id: "los",
    title: "Loan Origination System",
    desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    nbfc: true,
    icon: (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        <path d="M23 8v30M8 23h30" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M12 12l22 22M12 34L34 12" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="23" cy="23" r="5" stroke="white" strokeWidth="1.2"/>
      </svg>
    ),
  },

  {
    id: "lms",
    title: "Loan Management System",
    desc: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    nbfc: true,
    icon: (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        <path d="M23 8v30M8 23h30" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M12 12l22 22M12 34L34 12" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="23" cy="23" r="8" stroke="white" strokeWidth="1.2"/>
        <circle cx="23" cy="23" r="2" fill="white"/>
      </svg>
    ),
  },
];

export default function Solutions() {
  const { ref, visible } = useInView();

  return (
    <section ref={ref} className={styles.section}>
      <div className={styles.container}>
        {/* Left */}
        <div className={styles.left} data-visible={String(visible)}>
          <h2 className={styles.heading}>
            All of our solutions are<br />tailor-made to your needs
          </h2>
          
          <Button variant="outlined" size="lg">REQUEST DEMO</Button>
        </div>

        {/* Right: card grid */}
        <div className={styles.grid} data-visible={String(visible)}>
          {SOLUTIONS.map((s, i) => (
            <div
              key={s.id}
              className={styles.card}
              style={{ "--stagger": `${i * 0.08}s` } as React.CSSProperties}
            >
              <div className={styles.cardTop}>
                <div className={styles.iconWrap}>{s.icon}</div>
                {s.nbfc && <span className={styles.nbfcBadge}>NBFC</span>}
              </div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
              <a href="#" className={styles.learnMore}>
                LEARN MORE&nbsp;&nbsp;→
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
