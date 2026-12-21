import type { ComponentPropsWithRef, ElementType } from "react";

import styles from "./Card.module.scss";

type CardProps<T extends ElementType = "div"> = {
  as?: T;
  className?: string;
  variant?: "retro";
} & Omit<ComponentPropsWithRef<T>, "as" | "className" | "variant">;

export default function Card<T extends ElementType = "div">({
  as,
  className = "",
  variant,
  ...props
}: CardProps<T>) {
  const Element = as ?? "div";
  const variantClass = variant ? styles[`ui-card--${variant}`] : "";

  return (
    <Element
      className={[styles["ui-card"], variantClass, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
