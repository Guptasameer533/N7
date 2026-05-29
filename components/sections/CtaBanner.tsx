"use client";
import Button from "../ui/Button";
import DecorativeText from "../ui/DecorativeText";
import styles from "./CtaBanner.module.css";
import { useInView } from "@/hooks/useInView";

export default function CtaBanner() {
  const { ref, visible } = useInView();

  return (
    <section className={styles.wrapper}>
      <div
        ref={ref}
        className={styles.card}
        data-visible={String(visible)}
      >
        <DecorativeText text="CB7" gradientId="ctaCb7Grad" className={styles.decorCB7} />

        <h2 className={styles.heading}>
          Take the full advantage of<br />going paper-less now.
        </h2>
        <p className={styles.body}>
          N7 helps your financial institution improve the client experience,<br />
          automate and optimize procedures, simplify banking operations
        </p>

        <div className={styles.ctas}>
          <Button variant="outlined" size="lg">CONTACT US</Button>
          <Button variant="gradient" size="lg">REQUEST DEMO</Button>
        </div>
      </div>
    </section>
  );
}
