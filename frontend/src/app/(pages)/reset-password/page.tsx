import { Suspense } from "react";

import { ResetPassword } from "@/features/auth";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ResetPassword />
    </Suspense>
  );
}
