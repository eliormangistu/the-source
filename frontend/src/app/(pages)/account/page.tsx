import "@/styles/pages/_account.scss";
import Account from "@/components/account/Account";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function AccountPage() {
  return (
    <ProtectedRoute>
      <Account />
    </ProtectedRoute>
  );
}
