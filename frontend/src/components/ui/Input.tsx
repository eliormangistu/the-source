import styles from "./Input.module.scss";
import type { ComponentPropsWithoutRef } from "react";

type InputProps = ComponentPropsWithoutRef<"input">;

export default function Input({
  className = "",
  ...props
}: InputProps) {
  return <input className={[styles["ui-input"], className].filter(Boolean).join(" ")} {...props} />;
}
