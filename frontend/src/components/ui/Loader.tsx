import { LoaderProps } from "@/components/ui/loader-types";

import styles from "./Loader.module.scss";

export default function Loader({ text = "Loading..." }: LoaderProps) {
  return (
    <div className={styles.loader} role="status" aria-live="polite" aria-label={text}>
      <div className={styles["loader-spinner"]} aria-hidden="true" />

      <p>{text}</p>
    </div>
  );
}
