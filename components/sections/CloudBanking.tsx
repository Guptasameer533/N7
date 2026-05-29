"use client";

import Image from "next/image";
import Button from "../ui/Button";
import DecorativeText from "../ui/DecorativeText";
import styles from "./CloudBanking.module.css";
import { useInView } from "@/hooks/useInView";


export default function CloudBanking() {
  const { ref, visible } = useInView();

  return (
    <section ref={ref} className={styles.section}>
      <DecorativeText text="CB7" gradientId="cb7Grad" className={styles.bgText} />
      <div aria-hidden className={styles.decorNumber}>7</div>

      <div className={styles.container}>
        {/* Left */}
        <div className={styles.left} data-visible={String(visible)}>
          <h2 className={styles.heading}>
            A complete cloud-based<br />core banking.
          </h2>
          <p className={styles.body}>
            Faster time to market with our cloud-based<br />core banking services
          </p>
          <div className={styles.ctaGroup}>
            <Button variant="gradient" size="lg">REQUEST DEMO</Button>
            <a href="#" className={styles.learnMore}>LEARN MORE&nbsp;&nbsp;→</a>
          </div>
        </div>

        {/* Right: AML Dashboard */}
        <div className={styles.right} data-visible={String(visible)}>
          <div className={styles.amlWrap}>
            <Image src="/aml_right.png" alt="AML Dashboard" width={700} height={500} className={styles.amlMain} />
          </div>
        </div>
      </div>
    </section>
  );
}
