"use client";

import React from "react";
import Button from "../ui/Button";
import styles from "./SimpleCta.module.css";
import { useInView } from "@/hooks/useInView";

export default function SimpleCta() {
  const { ref, visible } = useInView();

  return (
    <section className={styles.section}>
      <div
        ref={ref}
        className={styles.inner}
        data-visible={String(visible)}
      >
        <div className={styles.content}>
          <h2 className={styles.heading}>
            Take the full advantage of<br />going paper-less now.
          </h2>
          <p className={styles.body}>
            N7 helps your financial institution improve the client experience,<br />
            automate and optimize procedures, simplify banking operations
          </p>
        </div>
        <div className={styles.btns}>
          <Button variant="outlined" size="lg">CONTACT US</Button>
          <Button variant="gradient" size="lg">REQUEST DEMO</Button>
        </div>
      </div>
    </section>
  );
}
