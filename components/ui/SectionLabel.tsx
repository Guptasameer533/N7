import React from "react";
import styles from "./SectionLabel.module.css";

export default function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={dark ? styles.labelDark : styles.label}>
      {children}
    </span>
  );
}
