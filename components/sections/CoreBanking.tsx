"use client";
import Image from "next/image";
import styles from "./CoreBanking.module.css";
import { useInView } from "@/hooks/useInView";
import CheckIcon from "../ui/CheckIcon";

const FEATURES_LEFT = [
  "Customer-On Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
];

const FEATURES_RIGHT = [
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan management",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
];


export default function CoreBanking() {
  const { ref, visible } = useInView();

  return (
    <section ref={ref} className={styles.section}>

      <div className={styles.container}>
        {/* Left: KYC Dashboard mockup */}
        <div className={styles.left} data-visible={String(visible)}>
          <Image src="/aml_left.png" alt="KYC Dashboard" width={600} height={500} className={styles.amlLeftImg} />
        </div>

        {/* Right: content */}
        <div className={styles.right} data-visible={String(visible)}>
          <h2 className={styles.heading}>
            Run a more efficient, flexible, and digitally connected core banking system
          </h2>

          <p className={styles.whatYouGet}>What you will get:</p>

          <div className={styles.featuresGrid}>
            <div className={styles.featuresCol}>
              {FEATURES_LEFT.map((f, i) => (
                <div key={i} className={styles.featureItem}>
                  <div className={styles.checkCircle}>
                    <CheckIcon />
                  </div>
                  <span className={styles.featureText}>{f}</span>
                </div>
              ))}
            </div>
            <div className={styles.featuresCol}>
              {FEATURES_RIGHT.map((f, i) => (
                <div key={i} className={styles.featureItem}>
                  <div className={styles.checkCircle}>
                    <CheckIcon />
                  </div>
                  <span className={styles.featureText}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
