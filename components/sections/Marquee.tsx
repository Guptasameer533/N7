"use client";
import Image from "next/image";
import styles from "./Marquee.module.css";

function HandWave() {
  return <span className={styles.handWave}>👋</span>;
}

const ITEMS = [
  { text: "N7", highlight: true },
  { star: true },
  { hand: true, text: " to the new way of banking" },
  { star: true },
  { text: "CB7", highlight: true },
  { star: true },
  { text: "N7", highlight: true },
  { star: true },
  { hand: true, text: " to the new way of banking" },
  { star: true },
  { text: "CB7", highlight: true },
  { star: true },
];

export default function Marquee() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className={
              "highlight" in item && item.highlight
                ? `${styles.item} ${styles.highlight}`
                : styles.item
            }
          >
            {"star" in item
              ? <Image src="/star.png" alt="" width={16} height={16} className={styles.starIcon} aria-hidden />
              : "hand" in item
              ? <><HandWave />{item.text}</>
              : item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
