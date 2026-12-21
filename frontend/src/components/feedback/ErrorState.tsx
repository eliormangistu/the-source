import { ErrorStateProps } from "@/lib/api/types";
import { CommonMessage } from "@/lib/messages";
import { Button, Card } from "@/components/ui";


import cardStyles from "../ui/Card.module.scss";
import styles from "./ErrorState.module.scss";

export default function ErrorState({
  title,
  message,
  retryLabel = CommonMessage.TRY_AGAIN,
  onRetry,
}: ErrorStateProps) {
  return (
    <main className={styles["error-page"]} aria-labelledby="error-title">
      <Card className={`${styles["error-page-card"]} ${cardStyles["ui-card--square"]}`}>
        <h1 id="error-title">{title}</h1>

        <p>{message}</p>

        {onRetry && (
          <Button type="button" variant="primary" onClick={onRetry}>
            {retryLabel}
          </Button>
        )}
      </Card>
    </main>
  );
}
