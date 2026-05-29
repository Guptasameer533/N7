"use client";
import React from "react";
import styles from "./Button.module.css";

type Variant = "gradient" | "outlined" | "outlined-dark";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties; // escape hatch for truly one-off overrides
};

export default function Button({
  variant = "gradient",
  size = "md",
  children,
  onClick,
  className = "",
  style,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      data-variant={variant}
      data-size={size}
      className={`${styles.btn} ${className}`}
      style={style}
    >
      {children}
    </button>
  );
}
