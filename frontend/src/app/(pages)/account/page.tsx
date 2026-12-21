import { Account } from "@/features/account";
import { ProtectedRoute } from "@/features/auth";

export default function AccountPage() {
  return (
    <ProtectedRoute>
      <Account />
    </ProtectedRoute>
  );
}
