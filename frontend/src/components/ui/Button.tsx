import type { ComponentPropsWithRef } from "react";

import styles from "./Button.module.scss";

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "primary";
};

export default function Button({
  className = "",
  variant,
  ...props
}: ButtonProps) {
  const variantClass = variant ? styles[`ui-button--${variant}`] : "";

  return (
    <button
      className={
        [styles["ui-button"], variantClass, className].filter(Boolean).join(" ")
      }
      {...props}
    />
  );
}
